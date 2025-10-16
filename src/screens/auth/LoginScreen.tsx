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

const LoginScreen: React.FC<AuthStackScreenProps<'Login'>> = ({ navigation }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const emailRef = useRef<CustomInputRef>(null);
  const passwordRef = useRef<CustomInputRef>(null);

  const validateEmail = (text: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(text);
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    if (emailError) setEmailError('');
  };

  const handlePasswordChange = (text: string) => {
    setPassword(text);
    if (passwordError) setPasswordError('');
  };

  const handleLogin = async () => {
    let hasError = false;

    setEmailError('');
    setPasswordError('');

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

    if (hasError) return;

    try {
      setIsLoading(true);
      await login(email, password);
      // Navigation will be handled automatically by RootStack after successful login
    } catch (err: any) {
      const errorMessage = err.message || 'Invalid credentials. Please try again.';
      setPasswordError(errorMessage);
      Alert.alert('Login Failed', errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const navigateToRegister = () => {
    navigation.navigate('Register');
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
            <Text style={styles.title}>{strings.welcome_back}</Text>
            <Text style={styles.subtitle}>{strings.welcome}</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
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
              returnKeyType="done"
              onSubmitEditing={handleLogin}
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
          </View>

            <CustomButton
              title={strings.login}
              onPress={handleLogin}
              loading={isLoading}
              variant="primary"
              size="large"
              fullWidth
            />

          <View style={styles.footer}>
            <Text style={styles.footerText}>{strings.do_not_have_account} </Text>
            <TouchableOpacity onPress={navigateToRegister} disabled={isLoading}>
              <Text style={styles.linkText}>{strings.register}</Text>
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
    paddingHorizontal: 24,
    paddingVertical: 50,
  },
  imageContainer: {
    alignSelf: 'center',
    marginBottom: 32,
    borderRadius:150,
    marginTop:50,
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
    fontSize: 40,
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
    marginTop: 20
  },
  inputIcon: {
    width: 20,
    height: 20,
    tintColor: colors.textSecondary,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 60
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

export default LoginScreen;
