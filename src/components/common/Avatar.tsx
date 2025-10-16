import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { commonStyles } from '../../styles';

interface AvatarProps {
  name?: string;
  size?: 'small' | 'medium' | 'large';
  image?: any;
  onPress?: () => void;
  style?: any;
}

export const Avatar: React.FC<AvatarProps> = ({
  name,
  size = 'medium',
  image,
  onPress,
  style,
}) => {
  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          container: { width: 36, height: 36, borderRadius: 18 },
          text: { fontSize: 14 },
        };
      case 'large':
        return {
          container: { width: 100, height: 100, borderRadius: 50 },
          text: { fontSize: 36 },
        };
      default: 
        return {
          container: { width: 40, height: 40, borderRadius: 20 },
          text: { fontSize: 16 },
        };
    }
  };

  const sizeStyles = getSizeStyles();
  const firstLetter = name?.charAt(0).toUpperCase() || 'U';

  const AvatarContent = () => (
    <View style={[commonStyles.avatar, sizeStyles.container, style]}>
      {image ? (
        <Image source={image} style={{ width: '100%', height: '100%', borderRadius: sizeStyles.container.borderRadius }} />
      ) : (
        <Text style={[commonStyles.avatarText, sizeStyles.text]}>{firstLetter}</Text>
      )}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        <AvatarContent />
      </TouchableOpacity>
    );
  }

  return <AvatarContent />;
};
