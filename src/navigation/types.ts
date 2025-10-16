import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';

/**
 * Authentication Stack Parameter List
 */
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

/**
 * Main Stack Parameter List (authenticated users)
 */
export type MainStackParamList = {
  Home: { sessionId?: string } | undefined;
  Profile: undefined;
  Sessions: undefined;
};

/**
 * Combined Root Stack Parameter List
 */
export type RootStackParamList = AuthStackParamList & MainStackParamList;

export type AuthStackScreenName = keyof AuthStackParamList;
export type MainStackScreenName = keyof MainStackParamList;
export type RootStackScreenName = keyof RootStackParamList;

/**
 * Navigation prop types for Auth Stack
 */
export type AuthStackNavigationProp<T extends AuthStackScreenName> =
  NativeStackNavigationProp<AuthStackParamList, T>;

export type AuthStackRouteProp<T extends AuthStackScreenName> = RouteProp<
  AuthStackParamList,
  T
>;

export type AuthStackScreenProps<T extends AuthStackScreenName> = {
  navigation: AuthStackNavigationProp<T>;
  route: AuthStackRouteProp<T>;
};

/**
 * Navigation prop types for Main Stack
 */
export type MainStackNavigationProp<T extends MainStackScreenName> =
  NativeStackNavigationProp<MainStackParamList, T>;

export type MainStackRouteProp<T extends MainStackScreenName> = RouteProp<
  MainStackParamList,
  T
>;

export type MainStackScreenProps<T extends MainStackScreenName> = {
  navigation: MainStackNavigationProp<T>;
  route: MainStackRouteProp<T>;
};

/**
 * Generic screen configuration for registry pattern
 */
export interface ScreenConfig<T extends RootStackScreenName = RootStackScreenName> {
  name: T;
  component: React.ComponentType<any>;
  options?: {
    title?: string;
    headerShown?: boolean;
    [key: string]: any;
  };
}

/**
 * Screen registry configuration with type discrimination
 */
export interface ScreenRegistryConfig {
  auth: ScreenConfig<AuthStackScreenName>[];
  main: ScreenConfig<MainStackScreenName>[];
}

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

