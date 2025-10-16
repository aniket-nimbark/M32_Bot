import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
import { useAuth } from '../../../context/AuthContext';
import { MainStackScreenProps } from '../../../navigation/types';
import { CustomButton } from '../../../components';
import { icons, strings } from '../../../helper';
import { getSessionsWithLatest, getSessionMessages } from '../../../firebase';
import { useFocusEffect } from '@react-navigation/native';
import { Header, Avatar, LoadingState } from '../../../components/common';
import { profileStyles } from '../../../styles';
import { formatDate, showConfirmationAlert, showSuccessAlert } from '../../../utils';

interface UserStats {
  totalChats: number;
  totalMessages: number;
  accountCreated: string;
}

const ProfileScreen: React.FC<MainStackScreenProps<'Profile'>> = ({ navigation }) => {
  const { user, logout }: any= useAuth();
  const [stats, setStats] = useState<UserStats>({
    totalChats: 0,
    totalMessages: 0,
    accountCreated: 'Recently',
  });
  const [isLoading, setIsLoading] = useState(true);

  const loadUserStats = useCallback(async () => {
    if (!user?.id) return;

    try {
      setIsLoading(true);
      const sessions = await getSessionsWithLatest(user.id);
      let totalMessageCount = 0;
      await Promise.all(
        sessions.map(async (session) => {
          try {
            const messages = await getSessionMessages(user.id, session.id);
            totalMessageCount += messages.length;
          } catch (error) {
            console.error(`Error loading messages for session ${session.id}:`, error);
          }
        })
      );
      
      const accountCreated = user.createdAt 
        ? formatDate(user.createdAt)
        : 'Recently';

      setStats({
        totalChats: sessions.length,
        totalMessages: totalMessageCount,
        accountCreated,
      });
    } catch (error) {
      console.error('Error loading user stats:', error);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useFocusEffect(
    useCallback(() => {
      loadUserStats();
    }, [loadUserStats])
  );

  const handleLogout = async () => {
    showConfirmationAlert(
      strings.logout_title,
      strings.logout_confirm_message,
      async () => {
        try {
          await logout();
          showSuccessAlert(strings.logout_success);
        } catch (error) {
          console.error('Logout failed:', error);
        }
      }
    );
  };

  const navigateBack = () => {
    navigation.goBack();
  };

  if (isLoading) {
    return <LoadingState message={strings.loading_profile} />;
  }

  return (
    <View style={profileStyles.container}>
      <Header
        title={strings.my_profile}
        leftIcon={icons.previous}
        onBackPress={navigateBack}
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={profileStyles.profileSection}>
          <Avatar
            name={user?.name}
            size="large"
          />
          <Text style={profileStyles.userName}>{user?.name || strings.user_fallback}</Text>
          <Text style={profileStyles.userEmail}>{user?.email || strings.email_fallback}</Text>
          
          <View style={profileStyles.verifiedBadge}>
            <Text style={profileStyles.verifiedText}>{strings.verified_user}</Text>
          </View>
        </View>
        <View style={profileStyles.statsSection}>
          <Text style={profileStyles.sectionTitle}>{strings.your_activity}</Text>
          
          <View style={profileStyles.statsGrid}>
            <View style={profileStyles.statCard}>
              <View style={profileStyles.statIcon}>
                <Image source={icons.chatbot} style={profileStyles.statIconImage} />
              </View>
              <Text style={profileStyles.statValue}>{isLoading ? '...' : stats.totalChats}</Text>
              <Text style={profileStyles.statLabel}>{strings.chat_sessions}</Text>
            </View>
            
            <View style={profileStyles.statCard}>
              <View style={profileStyles.statIcon}>
                <Text style={profileStyles.statEmoji}>💬</Text>
              </View>
              <Text style={profileStyles.statValue}>{isLoading ? '...' : stats.totalMessages}</Text>
              <Text style={profileStyles.statLabel}>{strings.messages}</Text>
            </View>
          </View>
        </View>
        <View style={profileStyles.infoSection}>
          <Text style={profileStyles.sectionTitle}>{strings.account_information}</Text>
          
          <View style={profileStyles.infoCard}>
            <View style={profileStyles.infoRow}>
              <View style={profileStyles.infoIconContainer}>
                <Image source={icons.user} style={profileStyles.infoIcon} />
              </View>
              <View style={profileStyles.infoContent}>
                <Text style={profileStyles.infoLabel}>{strings.full_name}</Text>
                <Text style={profileStyles.infoValue}>{user?.name || strings.not_set}</Text>
              </View>
            </View>
          </View>

          <View style={profileStyles.infoCard}>
            <View style={profileStyles.infoRow}>
              <View style={profileStyles.infoIconContainer}>
                <Image source={icons.email} style={profileStyles.infoIcon} />
              </View>
              <View style={profileStyles.infoContent}>
                <Text style={profileStyles.infoLabel}>{strings.email}</Text>
                <Text style={profileStyles.infoValue}>{user?.email || strings.not_set}</Text>
              </View>
            </View>
          </View>

          <View style={profileStyles.infoCard}>
            <View style={profileStyles.infoRow}>
              <View style={profileStyles.infoIconContainer}>
                <Text style={profileStyles.infoEmoji}>🆔</Text>
              </View>
              <View style={profileStyles.infoContent}>
                <Text style={profileStyles.infoLabel}>{strings.user_id}</Text>
                <Text style={profileStyles.infoValue} numberOfLines={1} ellipsizeMode="middle">
                  {user?.id ? `${user.id.substring(0, 8)}...` : strings.not_set}
                </Text>
              </View>
            </View>
          </View>

          <View style={profileStyles.infoCard}>
            <View style={profileStyles.infoRow}>
              <View style={profileStyles.infoIconContainer}>
                <Text style={profileStyles.infoEmoji}>📅</Text>
              </View>
              <View style={profileStyles.infoContent}>
                <Text style={profileStyles.infoLabel}>{strings.member_since}</Text>
                <Text style={[profileStyles.infoValue, profileStyles.primaryColor]}>{stats.accountCreated}</Text>
              </View>
            </View>
          </View>
        </View>
        <View style={profileStyles.buttonSection}>
          <CustomButton
            title={strings.view_chat_sessions}
            onPress={() => navigation.navigate('Sessions')}
            variant="secondary"
            size="large"
            fullWidth
            leftIcon={
              <Image
                source={icons.chatbot}
                style={profileStyles.buttonIcon}
                resizeMode="contain"
              />
            }
          />
          <CustomButton
            title={strings.logout_title}
            onPress={handleLogout}
            variant="danger"
            size="large"
            fullWidth
            leftIcon={
              <Image
                source={icons.previous}
                style={profileStyles.buttonIcon}
                resizeMode="contain"
              />
            }
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default ProfileScreen;