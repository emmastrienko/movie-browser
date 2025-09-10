import React from 'react';
import PropTypes from 'prop-types';
import {
  View,
  ActivityIndicator,
  Text,
  StyleSheet,
} from 'react-native';
import { colors } from '../styles/colors';

const LoadingSpinner = ({ text, size }) => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size={size} color={colors.accent} />
      {text && <Text style={styles.text}>{text}</Text>}
    </View>
  );
};

LoadingSpinner.propTypes = {
  text: PropTypes.string,
  size: PropTypes.oneOf(['small', 'large']),
};

LoadingSpinner.defaultProps = {
  text: 'Loading...',
  size: 'large',
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  text: {
    marginTop: 16,
    fontSize: 16,
    color: colors.white,
    textAlign: 'center',
  },
});

export default LoadingSpinner;