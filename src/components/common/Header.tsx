import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { commonStyles } from '../../styles';
import { colors } from '../../helper';

interface HeaderProps {
  title: string;
  subtitle?: string;
  showBackButton?: boolean;
  showRightButton?: boolean;
  rightButtonIcon?: any;
  rightButtonText?: string;
  onBackPress?: () => void;
  onRightPress?: () => void;
  leftIcon?: any;
  leftIconStyle?: any;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  showBackButton = false,
  showRightButton = false,
  rightButtonIcon,
  rightButtonText,
  onBackPress,
  onRightPress,
  leftIcon,
  leftIconStyle,
}) => {
  return (
    <View style={commonStyles.header}>
      <View style={commonStyles.headerLeft}>
        {showBackButton ? (
          <TouchableOpacity style={commonStyles.iconButton} onPress={onBackPress}>
            <Text style={[commonStyles.title, { fontSize: 24, color: colors.primary }]}>‹</Text>
          </TouchableOpacity>
        ) : leftIcon ? (
          <TouchableOpacity       onPress={onBackPress}>
            <Image source={leftIcon} style={[commonStyles.icon, leftIconStyle]} />
          </TouchableOpacity>
        ) : null}
        
        <View>
          <Text style={commonStyles.headerTitle}>{title}</Text>
          {subtitle && (
            <Text style={[commonStyles.subtitle, { marginTop: 2, color: colors.healthGreen }]}>
              {subtitle}
            </Text>
          )}
        </View>
      </View>
      
      <View style={commonStyles.headerRight}>
        {showRightButton && (
          <TouchableOpacity style={commonStyles.iconButton} onPress={onRightPress}>
            {rightButtonIcon ? (
              <Image source={rightButtonIcon} style={commonStyles.icon} />
            ) : rightButtonText ? (
              <Text style={[commonStyles.subtitle, { color: colors.primary }]}>{rightButtonText}</Text>
            ) : null}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};
