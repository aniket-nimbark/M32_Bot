import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, Alert } from 'react-native';
import { GiftedChat, IMessage, Bubble, Send, InputToolbar, Avatar } from 'react-native-gifted-chat';
import { MainStackScreenProps } from '../../../navigation/types';
import { useAuth } from '../../../context/AuthContext';
import { colors, icons, strings } from '../../../helper';
import { storeChat, getSessionMessages } from '../../../firebase';
import { getChatbotResponse } from '../../../api';
import { formatBackendResponse } from '../../../utils/messageFormatter';
import { Avatar as CustomAvatar, MarkdownText } from '../../../components/common';
import { chatStyles } from '../../../styles';
import { generateSessionId, createWelcomeMessage, createUserMessage, createAIMessage } from '../../../utils';

const HomeScreen: React.FC<MainStackScreenProps<'Home'>> = ({ navigation, route }) => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [sessionId, setSessionId] = useState<string>('');
  const [isNewSession, setIsNewSession] = useState<boolean>(true);
  const [isBotTyping, setIsBotTyping] = useState<boolean>(false);

  useEffect(() => {
    if (route.params?.sessionId) {
      setSessionId(route.params.sessionId);
      setIsNewSession(false);
    } else {
      setSessionId(generateSessionId());
      setIsNewSession(true);
    }
  }, [route.params?.sessionId]);

  useEffect(() => {
    const loadMessages = async () => {
      if (!user?.id || !sessionId) return;

      try {
        const firebaseMessages = await getSessionMessages(user.id, sessionId);
        
        if (firebaseMessages.length > 0) {
          const giftedMessages: IMessage[] = firebaseMessages.map((msg) => ({
            _id: msg.id,
            text: msg.text,
            createdAt: msg.timestamp,
            user: {
              _id: msg.type === 'user' ? 1 : 2,
              name: msg.type === 'user' ? user.name : 'HealthBot',
              avatar: msg.type === 'user' ? undefined : icons.chatbot,
            },
          }));
          setMessages(giftedMessages.reverse());
          setIsNewSession(false);
        } else {
          const welcomeData = createWelcomeMessage();
          const welcomeMessage: IMessage = {
            _id: welcomeData.id,
            text: welcomeData.text,
            createdAt: welcomeData.timestamp,
            user: {
              _id: 2,
              name: 'HealthBot',
              avatar: icons.chatbot,
            },
          };
          setMessages([welcomeMessage]);
          await storeChat(user.id, sessionId, welcomeData, true);
        }
      } catch (error) {
        console.error('Error loading messages:', error);
      }
    };

    loadMessages();
  }, [user, sessionId]);

  const handleSendMessage = useCallback(async (userMessage: IMessage) => {
    if (!user?.id || !sessionId) return;

    try {
      const userMessageData = createUserMessage(userMessage.text);
      await storeChat(user.id, sessionId, userMessageData, isNewSession);
      setIsBotTyping(true);

      try {
        const data = await getChatbotResponse(userMessage.text, isNewSession);
        if (isNewSession) {
          setIsNewSession(false);
        }
        
        const botResponseText = formatBackendResponse(data);

        const botMessageData = createAIMessage(botResponseText);
        const botMessage: IMessage = {
          _id: botMessageData.id,
          text: botMessageData.text,
          createdAt: botMessageData.timestamp,
          user: {
            _id: 2,
            name: 'HealthBot',
            avatar: icons.chatbot,
          },
        };

        setMessages(previousMessages =>
          GiftedChat.append(previousMessages, [botMessage])
        );

        await storeChat(user.id, sessionId, botMessageData, false);
      } catch (apiError: any) {
        console.error('API Error:', apiError);
        
        const errorMessage: IMessage = {
          _id: Math.random().toString(),
          text: `Sorry, I encountered an error: ${apiError.message || 'Unable to get a response'}. Please try again.`,
          createdAt: new Date(),
          user: {
            _id: 2,
            name: 'HealthBot',
            avatar: icons.chatbot,
          },
        };
        
        setMessages(previousMessages =>
          GiftedChat.append(previousMessages, [errorMessage])
        );
      } finally {
        setIsBotTyping(false);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      Alert.alert('Error', 'Failed to send message. Please try again.');
    }
  }, [user, sessionId, isNewSession]);

  const onSend = useCallback(async (newMessages: IMessage[] = []) => {
    if (newMessages.length === 0) return;
    setMessages(previousMessages =>
      GiftedChat.append(previousMessages, newMessages)
    );

    const userMessage = newMessages[0];
    await handleSendMessage(userMessage);
  }, [handleSendMessage]);

  const navigateToProfile = () => {
    navigation.navigate('Profile');
  };

  const handleNewChat = useCallback(async () => {
    if (!user?.id) return;

    try {
      const newSessionId = generateSessionId();
      setSessionId(newSessionId);
      setIsNewSession(true);
      const welcomeData = createWelcomeMessage();
      const welcomeMessage: IMessage = {
        _id: welcomeData.id,
        text: welcomeData.text,
        createdAt: welcomeData.timestamp,
        user: {
          _id: 2,
          name: 'HealthBot',
          avatar: icons.chatbot,
        },
      };

      setMessages([welcomeMessage]);

      await storeChat(user.id, newSessionId, welcomeData, true);
      setIsNewSession(false);
    } catch (error) {
      console.error('Error creating new chat:', error);
      Alert.alert('Error', 'Failed to create new chat. Please try again.');
    }
  }, [user]);

  const renderBubble = (props: any) => {
    return (
      <Bubble
        {...props}
        wrapperStyle={chatStyles.bubbleWrapper}
        textStyle={chatStyles.bubbleText}
        renderMessageText={(messageProps: any) => (
          <MarkdownText style={messageProps.position === 'left' ? chatStyles.bubbleText.left : chatStyles.bubbleText.right}>
            {messageProps.currentMessage?.text || ''}
          </MarkdownText>
        )}
        renderTime={(timeProps: any) => (
          <>
          {timeProps.timeString ? 
          <Text style={[
            chatStyles.timeTextBase,
            {
              color: props.currentMessage.user._id === 1 ? colors.primaryLight : colors.darkThemeColor,
            }
          ]}>
            {timeProps.timeString}
          </Text>:null}
          </>
        )}
      />
    );
  };

  const renderSend = (props: any) => {
    return (
      <Send {...props}>
        <View style={chatStyles.sendButton}>
        <Text style={chatStyles.sendIcon}>{strings.send_button}</Text>        
        </View>
      </Send>
    );
  };

  const renderInputToolbar = (props: any) => {
    return (
      <InputToolbar
        {...props}
        primaryStyle={chatStyles.inputPrimary}
        accessoryStyle={chatStyles.inputAccessory}
      />
    );
  };

  const renderAvatar = (props: any) => {
    if (props.currentMessage.user._id === 2) {
      // Bot avatar
      return (
        <View style={chatStyles.botAvatarContainer}>
          <Image
            source={icons.chatbot}
            style={{ width: 24, height: 24, tintColor: colors.primary }}
            resizeMode="contain"
          />
        </View>
      );
    }
    return <Avatar {...props} />;
  };

  return (
    <View style={chatStyles.chatContainer}>
      {/* Custom Header */}
      <View style={chatStyles.chatHeader}>
        <View style={chatStyles.chatHeaderLeft}>
          <Image
            source={icons.chatbot}
            style={{ width: 40, height: 40, tintColor: colors.primary }}
            resizeMode="contain"
          />
          <View>
            <Text style={chatStyles.chatHeaderTitle}>{strings.healthbot}</Text>
            <Text style={chatStyles.chatHeaderSubtitle}>{strings.online}</Text>
          </View>
        </View>
        
        <View style={chatStyles.chatHeaderRight}>
          <TouchableOpacity 
            onPress={() => navigation.navigate('Sessions')} 
            style={chatStyles.sessionsButton}
          >
            <Image
              source={icons.chatbot}
              style={{ width: 24, height: 24, tintColor: colors.primary }}
              resizeMode="contain"
            />
          </TouchableOpacity>
          
          <TouchableOpacity 
            onPress={handleNewChat} 
            style={chatStyles.sessionsButton}
          >
            <Image
              source={icons.plusButton}
              style={{ width: 24, height: 24, tintColor: colors.primary }}
              resizeMode="contain"
            />
          </TouchableOpacity>
          
          <CustomAvatar
            name={user?.name}
            onPress={navigateToProfile}
          />
        </View>
      </View>

      <GiftedChat
        messages={messages}
        onSend={newMessages => onSend(newMessages)}
        user={{
          _id: 1,
          name: user?.name || 'User',
        }}
        renderBubble={renderBubble}
        renderSend={renderSend}
        renderInputToolbar={renderInputToolbar}
        renderAvatar={renderAvatar}
        placeholder={strings.chat_input_placeholder}
        alwaysShowSend
        showUserAvatar={false}
        renderAvatarOnTop
        bottomOffset={20}
        minInputToolbarHeight={70}
        isTyping={isBotTyping}
        textInputProps={{
          multiline: true,
          numberOfLines: 4,
          maxLength: 500,
          style: chatStyles.textInput,
        }}
        timeTextStyle={{
          left: { 
            color: colors.darkThemeColor,
            fontFamily: 'System',
            fontSize: 11,
          },
          right: { 
            color: colors.primaryLight,
            fontFamily: 'System',
            fontSize: 11,
          },
        }}
      />
    </View>
  );
};


export default HomeScreen;
