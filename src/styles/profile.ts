import { StyleSheet } from 'react-native';
import { colors, typography } from '../theme/colors';

export const profileStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: typography.fontBold,
    color: colors.textPrimary,
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 16,
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  settingsIcon: {
    width: 24,
    height: 24,
    tintColor: colors.primary,
  },

  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  scrollContent: {
    paddingBottom: 20,
  },

  profileSection: {
    alignItems: 'center',
    marginBottom: 32,
    paddingTop: 24,
    
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: colors.primaryLight,
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 36,
    fontFamily: typography.fontBold,
    color: colors.white,
  },
  userName: {
    fontSize: 24,
    fontFamily: typography.fontBold,
    color: colors.textPrimary,
    marginBottom: 8,
  },
  userEmail: {
    fontSize: 16,
    fontFamily: typography.fontRegular,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  verifiedBadge: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  verifiedText: {
    fontSize: 14,
    fontFamily: typography.fontSemiBold,
    color: colors.primary,
  },

  statsSection: {
    marginBottom: 32,
    marginHorizontal:20,

  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: typography.fontBold,
    color: colors.textPrimary,
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.border,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statIconImage: {
    width: 28,
    height: 28,
    tintColor: colors.primary,
  },
  statEmoji: {
    fontSize: 28,
    fontFamily: typography.fontBold,
    color: colors.primary,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 20,
    fontFamily: typography.fontBold,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: typography.fontRegular,
    color: colors.textSecondary,
    textAlign: 'center',
  },

  infoSection: {
    marginBottom: 32,
    marginHorizontal:20,

  },
  infoCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIconContainer: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  infoIcon: {
    width: 22,
    height: 22,
    tintColor: colors.primary,
  },
  infoEmoji: {
    fontSize: 20,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 14,
    fontFamily: typography.fontRegular,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    fontFamily: typography.fontSemiBold,
    color: colors.textPrimary,
  },
  primaryColor: {
    color: colors.primary,
  },

  buttonSection: {
    gap: 16,
    marginHorizontal:20,
    marginBottom:20,
  },
  buttonIcon: {
    width: 20,
    height: 20,
    tintColor: colors.white,
  },
});
