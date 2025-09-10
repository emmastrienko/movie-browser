import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  Dimensions,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import LoadingSpinner from '../components/LoadingSpinner';
import { getMovieDetails } from '../services/omdbApi';
import { mockMovieDetail } from '../mockData';
import { colors } from '../styles/colors';
import { globalStyles } from '../styles/globalStyles';

const { width } = Dimensions.get('window');

const MovieDetailScreen = ({ route }) => {
  const { movieId } = route.params;
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMovieDetails();
  }, [movieId]);

  const loadMovieDetails = async () => {
    try {
      const result = await getMovieDetails(movieId);
      
      if (result.success) {
        setMovie(result.movie);
      } else {
        Alert.alert('Error', result.error || 'Failed to load movie details');
      }
    } catch (error) {
      // Fallback to mock data if API fails
      console.log('Using mock data due to API error');
      setMovie(mockMovieDetail);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={globalStyles.container}>
        <LoadingSpinner text="Loading movie details..." />
      </View>
    );
  }

  if (!movie) {
    return (
      <View style={globalStyles.centerContent}>
        <Text style={globalStyles.title}>Movie Not Found</Text>
        <Text style={globalStyles.text}>
          Unable to load movie details
        </Text>
      </View>
    );
  }

  const formatRating = (rating) => {
    if (!rating || rating === 'N/A') return null;
    return parseFloat(rating).toFixed(1);
  };

  const renderInfoRow = (label, value, icon) => {
    if (!value || value === 'N/A') return null;
    
    return (
      <View style={styles.infoRow}>
        <View style={styles.infoLabel}>
          <Icon name={icon} size={18} color={colors.accent} />
          <Text style={styles.labelText}>{label}</Text>
        </View>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    );
  };

  return (
    <ScrollView style={globalStyles.container} showsVerticalScrollIndicator={false}>
      {/* Movie Poster */}
      <View style={styles.posterContainer}>
        {movie.Poster && movie.Poster !== 'N/A' ? (
          <Image source={{ uri: movie.Poster }} style={styles.poster} />
        ) : (
          <View style={styles.noPoster}>
            <Icon name="film" size={80} color={colors.gray} />
          </View>
        )}
        
        {/* Rating Badge */}
        {movie.imdbRating && movie.imdbRating !== 'N/A' && (
          <View style={styles.ratingBadge}>
            <Icon name="star" size={16} color={colors.gold} />
            <Text style={styles.ratingText}>
              {formatRating(movie.imdbRating)}
            </Text>
          </View>
        )}
      </View>

      {/* Movie Info */}
      <View style={styles.contentContainer}>
        {/* Title and Year */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{movie.Title}</Text>
          <Text style={styles.year}>({movie.Year})</Text>
        </View>

        {/* Plot */}
        {movie.Plot && movie.Plot !== 'N/A' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Plot</Text>
            <Text style={styles.plotText}>{movie.Plot}</Text>
          </View>
        )}

        {/* Movie Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Details</Text>
          
          {renderInfoRow('Director', movie.Director, 'megaphone')}
          {renderInfoRow('Writer', movie.Writer, 'create')}
          {renderInfoRow('Actors', movie.Actors, 'people')}
          {renderInfoRow('Genre', movie.Genre, 'pricetag')}
          {renderInfoRow('Runtime', movie.Runtime, 'time')}
          {renderInfoRow('Released', movie.Released, 'calendar')}
          {renderInfoRow('Rated', movie.Rated, 'shield-checkmark')}
          {renderInfoRow('Language', movie.Language, 'globe')}
          {renderInfoRow('Country', movie.Country, 'flag')}
          {renderInfoRow('Awards', movie.Awards, 'trophy')}
        </View>

        {/* Ratings */}
        {movie.Ratings && movie.Ratings.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Ratings</Text>
            {movie.Ratings.map((rating, index) => (
              <View key={index} style={styles.ratingRow}>
                <Text style={styles.ratingSource}>{rating.Source}</Text>
                <Text style={styles.ratingValue}>{rating.Value}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Box Office */}
        {movie.BoxOffice && movie.BoxOffice !== 'N/A' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Box Office</Text>
            <View style={styles.infoRow}>
              <View style={styles.infoLabel}>
                <Icon name="cash" size={18} color={colors.accent} />
                <Text style={styles.labelText}>Box Office</Text>
              </View>
              <Text style={styles.infoValue}>{movie.BoxOffice}</Text>
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  posterContainer: {
    alignItems: 'center',
    paddingVertical: 20,
    position: 'relative',
  },
  poster: {
    width: width * 0.6,
    height: width * 0.9,
    borderRadius: 12,
  },
  noPoster: {
    width: width * 0.6,
    height: width * 0.9,
    backgroundColor: colors.darkGray,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ratingBadge: {
    position: 'absolute',
    top: 30,
    right: (width * 0.2) / 2,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: colors.gold,
  },
  ratingText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  contentContainer: {
    padding: 20,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.white,
    textAlign: 'center',
    marginBottom: 8,
  },
  year: {
    fontSize: 18,
    color: colors.lightGray,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.accent,
    marginBottom: 12,
  },
  plotText: {
    fontSize: 16,
    color: colors.white,
    lineHeight: 24,
    textAlign: 'justify',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
    paddingVertical: 4,
  },
  infoLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 0.4,
  },
  labelText: {
    fontSize: 14,
    color: colors.lightGray,
    marginLeft: 8,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 14,
    color: colors.white,
    flex: 0.6,
    textAlign: 'right',
  },
  ratingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: colors.primary,
    borderRadius: 8,
    marginBottom: 6,
  },
  ratingSource: {
    fontSize: 14,
    color: colors.lightGray,
    flex: 1,
  },
  ratingValue: {
    fontSize: 14,
    color: colors.accent,
    fontWeight: 'bold',
  },
});

export default MovieDetailScreen;