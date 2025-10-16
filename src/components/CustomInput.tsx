import React, { useState, forwardRef, useImperativeHandle, useRef } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInputProps,
  ViewStyle,
  TextStyle,
  NativeSyntheticEvent,
  TextInputFocusEventData,
  Image,
} from 'react-native';
import { colors, typography } from '../theme';
import { icons } from '../helper';
export interface CustomInputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
  inputContainerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  labelStyle?: TextStyle;
  errorStyle?: TextStyle;
  showPasswordToggle?: boolean;
  onSubmitEditing?: () => void;
  required?: boolean;
  helperText?: string;
  showCharacterCount?: boolean;
  disabled?: boolean;
}
export interface CustomInputRef {
  focus: () => void;
  blur: () => void;
  clear: () => void;
  getValue: () => string;
  setValue: (text: string) => void;
}

const CustomInput = forwardRef<CustomInputRef, CustomInputProps>(
  (
    {
      label,
      error,
      leftIcon,
      rightIcon,
      containerStyle,
      inputContainerStyle,
      inputStyle,
      labelStyle,
      errorStyle,
      showPasswordToggle = true,
      secureTextEntry = false,
      onSubmitEditing,
      onFocus,
      onBlur,
      required = false,
      helperText,
      showCharacterCount = false,
      maxLength,
      disabled = false,
      editable = true,
      value,
      ...restProps
    },
    ref
  ) => {
    const inputRef = useRef<TextInput>(null);
    const [isFocused, setIsFocused] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    useImperativeHandle(ref, () => ({
      focus: () => inputRef.current?.focus(),
      blur: () => inputRef.current?.blur(),
      clear: () => inputRef.current?.clear(),
      getValue: () => value || '',
      setValue: (text: string) => {
        if (restProps.onChangeText) {
          restProps.onChangeText(text);
        }
      },
    }));

    const handleFocus = (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    const handleBlur = (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
      setIsFocused(false);
      onBlur?.(e);
    };

    const togglePasswordVisibility = () => {
      setIsPasswordVisible(!isPasswordVisible);
    };

    const isSecure = secureTextEntry && !isPasswordVisible;

    const isDisabled = disabled || !editable;

    return (
      <View style={[styles.container, containerStyle]}>
        {label && (
          <View style={styles.labelContainer}>
            <Text style={[styles.label, labelStyle]}>
              {label}
              {required && <Text style={styles.required}> *</Text>}
            </Text>
            {helperText && (
              <Text style={styles.helperText}>( {helperText} )</Text>
            )}
          </View>
        )}

        <View
          style={[
            styles.inputContainer,
            isFocused && styles.inputContainerFocused,
            error && styles.inputContainerError,
            isDisabled && styles.inputContainerDisabled,
            inputContainerStyle,
          ]}
        >
          {leftIcon && <View style={styles.leftIconContainer}>{leftIcon}</View>}

          <TextInput
            ref={inputRef}
            style={[
              styles.input,
              leftIcon ? styles.inputWithLeftIcon : undefined,
              (rightIcon || secureTextEntry) ? styles.inputWithRightIcon : undefined,
              isDisabled ? styles.inputDisabled : undefined,
              inputStyle,
            ]}
            secureTextEntry={isSecure}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onSubmitEditing={onSubmitEditing}
            editable={!isDisabled}
            maxLength={maxLength}
            value={value}
            placeholderTextColor="#999999"
            {...restProps}
          />

          {secureTextEntry && showPasswordToggle ? (
            <TouchableOpacity
              style={styles.rightIconContainer}
              onPress={togglePasswordVisibility}
              disabled={isDisabled}
              activeOpacity={0.7}
            >
              <Image
                source={isPasswordVisible ? icons.openEye : icons.hiddenEye}
                style={styles.eyeIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          ) : rightIcon ? (
            <View style={styles.rightIconContainer}>{rightIcon}</View>
          ) : null}
        </View>

        <View style={styles.footerContainer}>
          <View style={styles.helperContainer}>
            {error ? (
              <Text style={[styles.errorText, errorStyle]}>{error}</Text>
            ) : null}
          </View>

          {showCharacterCount && maxLength && (
            <Text style={styles.characterCount}>
              {value?.length || 0}/{maxLength}
            </Text>
          )}
        </View>
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 12,
  },
  labelContainer: {
    marginBottom: 8,
    flexDirection: 'row',
    gap: 5
  },
  label: {
    fontSize: 14,
    fontFamily: typography.fontSemiBold,
    color: colors.textPrimary,
  },
  required: {
    color: colors.error,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.inputBorder,
    paddingHorizontal: 16,
    minHeight: 54,
    shadowColor:colors.darkThemeColor,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 3.84,
    elevation: 5,
  },
  inputContainerFocused: {
    borderColor: colors.primary,
    backgroundColor: colors.white,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  inputContainerError: {
    borderColor: colors.error,
    backgroundColor: '#FFF5F5',
  },
  inputContainerDisabled: {
    backgroundColor: colors.inputBackgroundDisabled,
    opacity: 0.6,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: colors.textPrimary,
    paddingVertical: 12,
  },
  inputWithLeftIcon: {
    marginLeft: 12,
  },
  inputWithRightIcon: {
    marginRight: 12,
  },
  inputDisabled: {
    color: colors.textLight,
  },
  leftIconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightIconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 8,
  },
  eyeIcon: {
    width: 22,
    height: 22,
    tintColor: colors.textSecondary,
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: 6,
    paddingHorizontal: 4,
  },
  helperContainer: {
    flex: 1,
  },
  errorText: {
    fontSize: 12,
    color: colors.error,
    fontFamily: typography.fontMedium,
  },
  helperText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  characterCount: {
    fontSize: 12,
    color: colors.textLight,
    marginLeft: 8,
  },
});

CustomInput.displayName = 'CustomInput';

export default CustomInput;

