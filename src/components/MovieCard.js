import React from 'react';
import PropTypes from 'prop-types';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors } from '../styles/colors';

const MovieCard = ({ movie, onPress }) => {
  const { Title, Year, Poster, Type } = movie;
  
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.posterContainer}>
        {Poster && Poster !== 'N/A' ? (
          <Image source={{ uri: Poster }} style={styles.poster} />
        ) : (
          <View style={styles.noPosterContainer}>
            <Icon name="film" size={40} color={colors.gray} />
          </View>
        )}
      </View>
      
      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={2}>
          {Title}
        </Text>
        
        <View style={styles.detailsContainer}>
          <Text style={styles.year}>{Year}</Text>
          <View style={styles.typeContainer}>
            <Icon 
              name={Type === 'movie' ? 'film' : 'tv'} 
              size={14} 
              color={colors.accent} 
            />
            <Text style={styles.type}>{Type}</Text>
          </View>
        </View>
        
        <View style={styles.arrowContainer}>
          <Icon name="chevron-forward" size={20} color={colors.accent} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

MovieCard.propTypes = {
  movie: PropTypes.shape({
    Title: PropTypes.string.isRequired,
    Year: PropTypes.string.isRequired,
    Poster: PropTypes.string,
    Type: PropTypes.string.isRequired,
    imdbID: PropTypes.string.isRequired,
  }).isRequired,
  onPress: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 12,
    padding: 12,
    elevation: 3,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  posterContainer: {
    width: 80,
    height: 120,
    borderRadius: 8,
    overflow: 'hidden',
  },
  poster: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  noPosterContainer: {
    flex: 1,
    backgroundColor: colors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContainer: {
    flex: 1,
    paddingLeft: 12,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.darkGray,
    marginBottom: 8,
  },
  detailsContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  year: {
    fontSize: 16,
    color: colors.gray,
    marginBottom: 4,
  },
  typeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  type: {
    fontSize: 14,
    color: colors.accent,
    marginLeft: 4,
    textTransform: 'capitalize',
  },
  arrowContainer: {
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
});

export default MovieCard;