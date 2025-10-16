import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { commonStyles } from '../../styles';
import {  icons } from '../../helper';

interface EmptyStateProps {
  icon?: any;
  title: string;
  subtitle: string;
  buttonText?: string;
  onButtonPress?: () => void;
  iconSize?: number;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = icons.chatbot,
  title,
  subtitle,
  buttonText,
  onButtonPress,
  iconSize = 80,
}) => {
  return (
    <View style={commonStyles.emptyContainer}>
      <Image
        source={icon}
        style={[commonStyles.emptyIcon, { width: iconSize, height: iconSize }]}
        resizeMode="contain"
      />
      <Text style={commonStyles.emptyTitle}>{title}</Text>
      <Text style={commonStyles.emptySubtitle}>{subtitle}</Text>
      {buttonText && onButtonPress && (
        <TouchableOpacity onPress={onButtonPress}>
          <Text>{buttonText}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
