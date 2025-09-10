import React, { useState, useEffect } from "react";
import { View, FlatList, Text, StyleSheet, Alert } from "react-native";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import LoadingSpinner from "../components/LoadingSpinner";
import { searchMovies } from "../services/omdbApi";
import { mockMovies } from "../mockData";
import { colors } from "../styles/colors";
import { globalStyles } from "../styles/globalStyles";

const SearchScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    const defaultQuery = "top movies";
    setSearchQuery(defaultQuery);
    handleSearch(defaultQuery);
  }, []);

  const handleSearch = async (
    query = searchQuery,
    pageNum = 1,
    isLoadMore = false
  ) => {
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      Alert.alert("Error", "Please enter a movie title to search");
      return;
    }

    if (!isLoadMore) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }

    try {
      const result = await searchMovies(trimmedQuery, pageNum);

      if (result.success) {
        if (pageNum === 1) {
          setMovies(result.movies);
        } else {
          setMovies((prev) => [...prev, ...result.movies]);
        }
        setTotalResults(result.totalResults);
        setPage(pageNum);
      } else {
        if (pageNum === 1) {
          setMovies([]);
          setTotalResults(0);
        }
        Alert.alert("No Results", result.error || "No movies found");
      }
    } catch (error) {
      // Fallback to mock data if API fails
      console.log("Using mock data due to API error");
      if (pageNum === 1) {
        setMovies(mockMovies);
        setTotalResults(mockMovies.length);
      }
    } finally {
      setLoading(false);
      setLoadingMore(false);
      setHasSearched(true);
    }
  };

  const loadMoreMovies = () => {
    if (movies.length < totalResults && !loadingMore) {
      const nextPage = page + 1;
      handleSearch(searchQuery, nextPage, true);
    }
  };

  const navigateToDetail = (movie) => {
    navigation.navigate("MovieDetail", {
      movieId: movie.imdbID,
      movieTitle: movie.Title,
    });
  };

  const renderMovie = ({ item }) => (
    <MovieCard movie={item} onPress={() => navigateToDetail(item)} />
  );

  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <View style={styles.footerLoader}>
        <LoadingSpinner text="Loading more..." size="small" />
      </View>
    );
  };

  const renderEmptyState = () => {
    if (loading) return null;

    if (movies.length === 0) {
      return (
        <View style={globalStyles.centerContent}>
          <Text style={styles.emptyTitle}>No Movies Found</Text>
          <Text style={styles.emptyText}>
            Try searching with different keywords
          </Text>
        </View>
      );
    }

    if (!hasSearched) {
      return (
        <View style={globalStyles.centerContent}>
          <Text style={styles.emptyTitle}>🎬 Welcome to Movie Browser</Text>
          <Text style={styles.emptyText}>
            Search for your favorite movies and discover new ones!
          </Text>
        </View>
      );
    }

    return (
      <View style={globalStyles.centerContent}>
        <Text style={styles.emptyTitle}>No Movies Found</Text>
        <Text style={styles.emptyText}>
          Try searching with different keywords
        </Text>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={globalStyles.container}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSearch={() => handleSearch()}
        />
        <LoadingSpinner text="Searching movies..." />
      </View>
    );
  }

  return (
    <View style={globalStyles.container}>
      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        onSearch={() => handleSearch()}
      />

      {movies.length > 0 && (
        <View style={styles.resultsHeader}>
          <Text style={styles.resultsText}>
            Found {totalResults} results for "{searchQuery}"
          </Text>
        </View>
      )}

      <FlatList
        data={movies}
        renderItem={renderMovie}
        keyExtractor={(item) => item.imdbID}
        ListEmptyComponent={renderEmptyState}
        ListFooterComponent={renderFooter}
        onEndReached={loadMoreMovies}
        onEndReachedThreshold={0.5}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  resultsHeader: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  resultsText: {
    fontSize: 14,
    color: colors.lightGray,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.white,
    textAlign: "center",
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 16,
    color: colors.lightGray,
    textAlign: "center",
    paddingHorizontal: 40,
    lineHeight: 24,
  },
  footerLoader: {
    paddingVertical: 20,
  },
});

export default SearchScreen;
