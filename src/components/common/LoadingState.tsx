import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { commonStyles } from '../../styles';
import { colors } from '../../theme/colors';

interface LoadingStateProps {
  message?: string;
  size?: 'small' | 'large';
  color?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = 'Loading...',
  size = 'large',
  color = colors.darkThemeColor,
}) => {
  return (
    <View style={commonStyles.loadingContainer}>
      <ActivityIndicator size={size} color={color} />
      <Text style={commonStyles.loadingText}>{message}</Text>
    </View>
  );
};
