export const colors = {
  primary: '#02CAC1',           
  primaryDark: '#00A39F',       
  primaryDeep: '#048180',       
  primaryDarkest: '#0D5354',    
  
  background: '#EFFEFC',        
  backgroundSecondary: '#C7FFF8', 
  
  accent: '#096c6c',            
  
  success: '#34C759',           
  error: '#FF3B30',             
  warning: '#FF9500',           
  info: '#007AFF',              
  
  white: '#FFFFFF',
  black: '#000000',
  
  gray50: '#F9FAFB',
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray300: '#D1D5DB',
  gray400: '#9CA3AF',
  gray500: '#6B7280',
  gray600: '#4B5563',
  gray700: '#374151',
  gray800: '#1F2937',
  gray900: '#111827',
  
  textPrimary: '#0D5354',      
  textSecondary: '#048180',     
  textTertiary: '#6B7280',      
  textLight: '#9CA3AF',         
  textOnPrimary: '#FFFFFF',    
  
  border: '#C7FFF8',            
  borderDark: '#02CAC1',     
  borderLight: '#E5E7EB',       
  
  inputBackground: '#FFFFFF',
  inputBackgroundDisabled: '#F3F4F6',
  inputBorder: '#C7FFF8',
  inputBorderFocused: '#02CAC1',
  inputBorderError: '#FF3B30',
  
  medicalPrimary: '#02CAC1',    
  medicalSecondary: '#096c6c',  
  healthGreen: '#34C759',       
  emergencyRed: '#FF3B30',      
  cautionYellow: '#FF9500',     
  
  statusHealthy: '#34C759',
  statusWarning: '#FF9500',
  statusCritical: '#FF3B30',
  statusStable: '#02CAC1',
  statusActive: '#00A39F',
  darkThemeColor: '#003234',
  
  primaryLight: 'rgba(2, 202, 193, 0.1)',
  primaryMedium: 'rgba(2, 202, 193, 0.3)',
  primaryHeavy: 'rgba(2, 202, 193, 0.6)',
};

export const typography = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  
  fontBlack: 'Nunito-Black',
  fontExtraBold: 'Nunito-ExtraBold',
  fontBold: 'Nunito-Bold',
  fontSemiBold: 'Nunito-SemiBold',
  fontMedium: 'Nunito-Medium',
  fontRegular: 'Nunito-Regular',
  fontLight: 'Nunito-Light',
  fontExtraLight: 'Nunito-ExtraLight',
  
  tight: 1.2,
  normal: 1.5,
  relaxed: 1.75,
};


export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};


export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  full: 9999,
};


export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
};

export const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
};

export default theme;

