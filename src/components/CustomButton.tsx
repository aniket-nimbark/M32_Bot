import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacityProps,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import { colors, typography } from '../theme';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';


export type ButtonSize = 'small' | 'medium' | 'large';


export interface CustomButtonProps extends Omit<TouchableOpacityProps, 'style'> {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  containerStyle?: ViewStyle;
  buttonStyle?: ViewStyle;
  textStyle?: TextStyle;
  loadingColor?: string;
  iconGap?: number;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary',
  size = 'medium',
  leftIcon,
  rightIcon,
  fullWidth = false,
  containerStyle,
  buttonStyle,
  textStyle,
  loadingColor,
  iconGap = 8,
  ...restProps
}) => {
  
  const isDisabled = disabled || loading;

  const getVariantStyles = (): { button: ViewStyle; text: TextStyle } => {
    switch (variant) {
      case 'primary':
        return {
          button: { ...styles.primaryButton, backgroundColor: colors.primary },
          text: { ...styles.primaryText, color: colors.white },
        };
      case 'secondary':
        return {
          button: { ...styles.secondaryButton, backgroundColor: colors.accent },
          text: { ...styles.secondaryText, color: colors.white },
        };
      case 'outline':
        return {
          button: { ...styles.outlineButton, borderColor: colors.primary },
          text: { ...styles.outlineText, color: colors.primary },
        };
      case 'ghost':
        return {
          button: styles.ghostButton,
          text: { ...styles.ghostText, color: colors.primary },
        };
      case 'danger':
        return {
          button: { ...styles.dangerButton, backgroundColor: colors.error },
          text: { ...styles.dangerText, color: colors.white },
        };
      default:
        return {
          button: { ...styles.primaryButton, backgroundColor: colors.primary },
          text: { ...styles.primaryText, color: colors.white },
        };
    }
  };

  const getSizeStyles = (): { button: ViewStyle; text: TextStyle } => {
    switch (size) {
      case 'small':
        return {
          button: styles.smallButton,
          text: styles.smallText,
        };
      case 'medium':
        return {
          button: styles.mediumButton,
          text: styles.mediumText,
        };
      case 'large':
        return {
          button: styles.largeButton,
          text: styles.largeText,
        };
      default:
        return {
          button: styles.mediumButton,
          text: styles.mediumText,
        };
    }
  };

  /**
   * Get loading indicator color based on variant
   */
  const getLoadingColor = (): string => {
    if (loadingColor) return loadingColor;
    
    switch (variant) {
      case 'primary':
      case 'secondary':
      case 'danger':
        return colors.white;
      case 'outline':
      case 'ghost':
        return colors.darkThemeColor;
      default:
        return colors.white;
    }
  };

  const variantStyles = getVariantStyles();
  const sizeStyles = getSizeStyles();

  return (
    <View style={[fullWidth && styles.fullWidth, containerStyle]}>
      <TouchableOpacity
        style={[
          styles.button,
          variantStyles.button,
          sizeStyles.button,
          fullWidth && styles.fullWidth,
          isDisabled && styles.disabledButton,
          buttonStyle,
        ]}
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={0.7}
        accessibilityRole="button"
        accessibilityState={{ disabled: isDisabled, busy: loading }}
        accessibilityLabel={title}
        {...restProps}
      >
        {loading ? (
          <ActivityIndicator color={getLoadingColor()} size="small" />
        ) : (
          <View style={styles.content}>
            {leftIcon && (
              <View style={[styles.iconContainer, { marginRight: iconGap }]}>
                {leftIcon}
              </View>
            )}
            
            <Text
              style={[
                styles.text,
                variantStyles.text,
                sizeStyles.text,
                isDisabled && styles.disabledText,
                textStyle,
              ]}
            >
              {title}
            </Text>
            
            {rightIcon && (
              <View style={[styles.iconContainer, { marginLeft: iconGap }]}>
                {rightIcon}
              </View>
            )}
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontFamily: typography.fontSemiBold,
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullWidth: {
    width: '100%',
  },
  primaryButton: {
    backgroundColor: colors.primary,
  },
  primaryText: {
    color: colors.white,
  },
  secondaryButton: {
    backgroundColor: colors.accent,
  },
  secondaryText: {
    color: colors.white,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  outlineText: {
    color: colors.primary,
  },
  ghostButton: {
    backgroundColor: 'transparent',
  },
  ghostText: {
    color: colors.primary,
  },
  dangerButton: {
    backgroundColor: colors.error,
  },
  dangerText: {
    color: colors.white,
  },
  smallButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    minHeight: 36,
  },
  smallText: {
    fontSize: 14,
  },
  mediumButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    minHeight: 48,
  },
  mediumText: {
    fontSize: 16,
  },
  largeButton: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    minHeight: 56,
  },
  largeText: {
    fontSize: 18,
  },
  disabledButton: {
    opacity: 0.5,
  },
  disabledText: {
    opacity: 0.7,
  },
});

export default CustomButton;

