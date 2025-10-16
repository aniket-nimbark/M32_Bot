import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import type { AuthStackScreenProps } from '../../navigation/types';
import { colors, icons, images, strings } from '../../helper';
import { typography } from '../../theme';
import { CustomInput, CustomButton, CustomInputRef } from '../../components';
import { useAuth } from '../../context';

const RegisterScreen: React.FC<AuthStackScreenProps<'Register'>> = ({ navigation }) => {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const nameRef = useRef<CustomInputRef>(null);
  const emailRef = useRef<CustomInputRef>(null);
  const passwordRef = useRef<CustomInputRef>(null);
  const confirmPasswordRef = useRef<CustomInputRef>(null);

  const validateEmail = (text: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(text);
  };

  const handleNameChange = (text: string) => {
    setName(text);
    if (nameError) setNameError('');
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    if (emailError) setEmailError('');
  };

  const handlePasswordChange = (text: string) => {
    setPassword(text);
    if (passwordError) setPasswordError('');
    if (confirmPassword && text === confirmPassword) {
      setConfirmPasswordError('');
    }
  };

  const handleConfirmPasswordChange = (text: string) => {
    setConfirmPassword(text);
    if (confirmPasswordError) setConfirmPasswordError('');
  };

  const handleRegister = async () => {
    let hasError = false;

    setNameError('');
    setEmailError('');
    setPasswordError('');
    setConfirmPasswordError('');

    if (!name) {
      setNameError('Name is required');
      hasError = true;
    } else if (name.length < 2) {
      setNameError('Name must be at least 2 characters');
      hasError = true;
    }

    if (!email) {
      setEmailError('Email is required');
      hasError = true;
    } else if (!validateEmail(email)) {
      setEmailError('Please enter a valid email');
      hasError = true;
    }

    if (!password) {
      setPasswordError('Password is required');
      hasError = true;
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      hasError = true;
    }

    if (!confirmPassword) {
      setConfirmPasswordError('Please confirm your password');
      hasError = true;
    } else if (password !== confirmPassword) {
      setConfirmPasswordError('Passwords do not match');
      hasError = true;
    }

    if (hasError) return;

    try {
      setIsLoading(true);
      await register(email, password, name);
      
      Alert.alert(
        'Registration Successful',
        'Your account has been created successfully! Welcome to BotMate.',
        [
          {
            text: 'OK',
            onPress: () => {
              // User will automatically be navigated to Home screen due to authentication state change
            },
          },
        ]
      );
    } catch (err: any) {
      const errorMessage = err.message || 'Registration failed. Please try again.';
      setEmailError(errorMessage);
      Alert.alert('Registration Failed', errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const navigateToLogin = () => {
    navigation.navigate('Login');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {/* Healthcare Image */}
          <View style={styles.imageContainer}>
            <Image
              source={images.healthcare}
              style={styles.healthcareImage}
            />
          </View>


          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>{strings.create_account}</Text>
            <Text style={styles.subtitle}>{strings.join_healthcare_community}</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <CustomInput
              ref={nameRef}
              label={strings.full_name}
              placeholder={strings.enter_full_name}
              value={name}
              onChangeText={handleNameChange}
              error={nameError}
              autoCapitalize="words"
              autoCorrect={false}
              returnKeyType="next"
              onSubmitEditing={() => emailRef.current?.focus()}
              disabled={isLoading}
              required
              leftIcon={
                <Image
                  source={icons.user}
                  style={styles.inputIcon}
                  resizeMode="contain"
                />
              }
            />

            <CustomInput
              ref={emailRef}
              label={strings.email}
              placeholder={strings.enter_email}
              value={email}
              onChangeText={handleEmailChange}
              error={emailError}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
              onSubmitEditing={() => passwordRef.current?.focus()}
              disabled={isLoading}
              required
              leftIcon={
                <Image
                  source={icons.email}
                  style={styles.inputIcon}
                  resizeMode="contain"
                />
              }
            />

            <CustomInput
              ref={passwordRef}
              label={strings.password}
              placeholder={strings.enter_password}
              value={password}
              onChangeText={handlePasswordChange}
              error={passwordError}
              secureTextEntry
              returnKeyType="next"
              onSubmitEditing={() => confirmPasswordRef.current?.focus()}
              disabled={isLoading}
              required
              leftIcon={
                <Image
                  source={icons.padlock}
                  style={styles.inputIcon}
                  resizeMode="contain"
                />
              }
              showPasswordToggle
              helperText={strings.password_min_helper}
            />

            <CustomInput
              ref={confirmPasswordRef}
              label={strings.confirm_password}
              placeholder={strings.confirm_password_placeholder}
              value={confirmPassword}
              onChangeText={handleConfirmPasswordChange}
              error={confirmPasswordError}
              secureTextEntry
              returnKeyType="done"
              onSubmitEditing={handleRegister}
              disabled={isLoading}
              required
              leftIcon={
                <Image
                  source={icons.padlock}
                  style={styles.inputIcon}
                  resizeMode="contain"
                />
              }
              showPasswordToggle
            />

            <CustomButton
              title={strings.register}
              onPress={handleRegister}
              loading={isLoading}
              variant="secondary"
              size="large"
              fullWidth
            />
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>{strings.already_have_account} </Text>
            <TouchableOpacity onPress={navigateToLogin} disabled={isLoading}>
              <Text style={styles.linkText}>{strings.login}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  imageContainer: {
    alignSelf: 'center',
    marginBottom: 32,
    borderRadius:150,
    marginTop:20,
    backgroundColor:'red',
    shadowColor:colors.darkThemeColor,
    shadowOffset: { width: 7, height: 7 },
    shadowOpacity: 0.5,
    shadowRadius: 3.84,
    elevation: 5,
  },
  healthcareImage: {
    width: 150,
    height: 150,
    borderRadius:150,

  },
  header: {
    marginBottom: 32,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontFamily: typography.fontBold,
    color: colors.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    fontFamily: typography.fontRegular,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  form: {
    marginBottom: 24,
  },
  inputIcon: {
    width: 20,
    height: 20,
    tintColor: colors.textSecondary,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  footerText: {
    fontSize: 14,
    fontFamily: typography.fontRegular,
    color: colors.textTertiary,
  },
  linkText: {
    fontSize: 14,
    fontFamily: typography.fontSemiBold,
    color: colors.primary,
  },
});

export default RegisterScreen;
