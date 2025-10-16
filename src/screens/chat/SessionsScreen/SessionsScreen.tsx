import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  RefreshControl,
} from 'react-native';
import { MainStackScreenProps } from '../../../navigation/types';
import { useAuth } from '../../../context/AuthContext';
import { colors, icons, strings } from '../../../helper';
import { getSessionsWithLatest, SessionListItem, deleteSession } from '../../../firebase';
import { useFocusEffect } from '@react-navigation/native';
import { Header, EmptyState, LoadingState } from '../../../components/common';
import { sessionsStyles } from '../../../styles';
import { formatDate, showDeleteConfirmation, showSuccessAlert, showErrorAlert } from '../../../utils';

const SessionsScreen: React.FC<MainStackScreenProps<'Sessions'>> = ({ navigation }) => {
  const { user } = useAuth();
  const [sessions, setSessions] = useState<SessionListItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [deletingSessionId, setDeletingSessionId] = useState<string | null>(null);

  const loadSessions = useCallback(async () => {
    if (!user?.id) return;

    try {
      setIsLoading(true);
      const userSessions = await getSessionsWithLatest(user.id);
      setSessions(userSessions);
    } catch (error) {
      console.error('Error loading sessions:', error);
      showErrorAlert(strings.failed_load_sessions);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadSessions();
    setRefreshing(false);
  }, [loadSessions]);

  useFocusEffect(
    useCallback(() => {
      loadSessions();
    }, [loadSessions])
  );


  const handleSessionPress = (sessionId: string) => {
    navigation.navigate('Home', { sessionId });
  };

  const handleDeleteSession = useCallback((sessionId: string, sessionTitle: string) => {
    showDeleteConfirmation(
      sessionTitle,
      async () => {
        try {
          if (!user?.id) return;
          
          setDeletingSessionId(sessionId);
          await deleteSession(user.id, sessionId);
          
          setSessions(prev => prev.filter(session => session.id !== sessionId));
          
          showSuccessAlert(strings.chat_deleted_success);
        } catch (error) {
          console.error('Error deleting session:', error);
          showErrorAlert(strings.failed_delete_chat);
        } finally {
          setDeletingSessionId(null);
        }
      }
    );
  }, [user]);

  const renderSessionItem = ({ item }: { item: SessionListItem }) => (
    <View style={sessionsStyles.sessionItem}>
      <TouchableOpacity
        style={sessionsStyles.sessionContent}
        onPress={() => handleSessionPress(item.id)}
        activeOpacity={0.7}
      >
        <View style={sessionsStyles.sessionHeader}>
          <Text style={sessionsStyles.sessionTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={sessionsStyles.sessionTime}>
            {formatDate(item.latestTimestamp)}
          </Text>
        </View>
        <View style={sessionsStyles.sessionFooter}>
          <View style={sessionsStyles.sessionIcon}>
            <Image
              source={icons.chatbot}
              style={{ width: 16, height: 16, tintColor: colors.primary }}
              resizeMode="contain"
            />
          </View>
          <Text style={sessionsStyles.sessionSubtitle}>
            {strings.chat_session}
          </Text>
        </View>
      </TouchableOpacity>
      
      <View style={sessionsStyles.sessionActions}>
        <TouchableOpacity
          style={[
            sessionsStyles.deleteButton,
            deletingSessionId === item.id && sessionsStyles.deleteButtonDisabled
          ]}
          onPress={() => handleDeleteSession(item.id, item.title)}
          activeOpacity={0.7}
          disabled={deletingSessionId === item.id}
        >
          <Text style={sessionsStyles.deleteButtonText}>
            {deletingSessionId === item.id ? '⏳' : '🗑️'}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={sessionsStyles.chevronContainer}
          onPress={() => handleSessionPress(item.id)}
          activeOpacity={0.7}
        >
          <Text style={sessionsStyles.chevron}>{strings.chevron_right}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderEmptyState = () => (
    <EmptyState
      icon={icons.chatbot}
      title={strings.no_chat_sessions}
      subtitle={strings.no_sessions_subtitle}
      buttonText={strings.start_new_chat}
      onButtonPress={() => navigation.navigate('Home')}
    />
  );

  if (isLoading) {
    return <LoadingState message={strings.loading_sessions} />;
  }

  return (
    <View style={sessionsStyles.container}>
      <Header
        title={strings.chat_sessions_title}
        showBackButton={true}
        onBackPress={() => navigation.goBack()}
        showRightButton={true}
        rightButtonIcon={icons.plusButton}
        onRightPress={() => navigation.navigate('Home')}
      />

      {sessions.length > 0 ? (
        <FlatList
          data={sessions}
          keyExtractor={(item) => item.id}
          renderItem={renderSessionItem}
          contentContainerStyle={sessionsStyles.listContainer}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.darkThemeColor}
            />
          }
          showsVerticalScrollIndicator={false}
        />
      ) : (
        renderEmptyState()
      )}
    </View>
  );
};

export default SessionsScreen;
