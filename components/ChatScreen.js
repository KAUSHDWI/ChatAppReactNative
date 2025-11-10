// components/ChatScreen.js
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  Animated,
  Easing
} from 'react-native';
import { Send, User, Smile, ChevronRight } from 'lucide-react-native'; // Use lucide-react-native
import { LinearGradient } from 'expo-linear-gradient'; // For background gradient

import ChatMessage from './ChatMessage';
import TypingIndicator from './TypingIndicator';

const ChatScreen = ({ member, onBack }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hey! How are you doing today?', isOwn: false, time: '10:30 AM' },
    { id: 2, text: `I'm doing great! Just finished working on a new project.`, isOwn: true, time: '10:31 AM' },
    { id: 3, text: 'That sounds exciting! What kind of project?', isOwn: false, time: '10:32 AM' },
    { id: 4, text: 'A real-time chat app with animations! 🚀', isOwn: true, time: '10:33 AM' },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollToEnd({ animated: true });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (inputText.trim() === '') return;

    setIsSending(true);
    const newMessage = {
      id: messages.length + 1,
      text: inputText,
      isOwn: true,
      time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
    };

    setTimeout(() => {
      setMessages([...messages, newMessage]);
      setInputText('');
      setIsSending(false);

      setTimeout(() => {
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          setMessages(prev => [
            ...prev,
            {
              id: prev.length + 1,
              text: 'That looks amazing! Love the animations! ✨',
              isOwn: false,
              time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
            },
          ]);
        }, 2000);
      }, 500);
    }, 300);
  };

  const handleSubmitEditing = () => {
    handleSend();
  };

  // Function to convert web linear-gradient to expo-linear-gradient props
  const parseGradientString = (gradientString) => {
    if (!gradientString || !gradientString.includes('linear-gradient')) {
      return { colors: ['#667eea', '#764ba2'], start: [0, 0], end: [1, 1] }; // Default fallback
    }

    const parts = gradientString.match(/linear-gradient\((\d+)deg,\s*(.*?)\)/);
    if (!parts) return { colors: ['#667eea', '#764ba2'], start: [0, 0], end: [1, 1] };

    const angle = parseInt(parts[1], 10); // e.g., 135
    const colorStops = parts[2].split(',').map(s => s.trim().split(' ')[0]);

    let start = [0, 0];
    let end = [1, 1];
    if (angle === 135) {
      start = [0, 1];
      end = [1, 0];
    } else if (angle === 45) {
        start = [0, 0];
        end = [1, 1];
    } else if (angle === 90) {
        start = [0, 0.5];
        end = [1, 0.5];
    } else if (angle === 0) {
        start = [0.5, 1];
        end = [0.5, 0];
    }

    return { colors: colorStops, start, end };
  };

  const gradientProps = parseGradientString(member.color);

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <LinearGradient
          colors={['#EEF2FF', '#F5EEFF', '#FDF2F8']} // from-indigo-50 via-purple-50 to-pink-50 approximated
          style={styles.mainContainer}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={onBack} style={styles.backButton}>
              <ChevronRight size={24} color="#4B5563" style={styles.backIcon} />
            </TouchableOpacity>
            <LinearGradient
              colors={gradientProps.colors}
              start={gradientProps.start}
              end={gradientProps.end}
              style={styles.headerAvatar}
            >
              <Text style={styles.headerAvatarText}>{member.name.charAt(0)}</Text>
            </LinearGradient>
            <View>
              <Text style={styles.headerTitle}>{member.name}</Text>
              <Text style={styles.headerStatus}>
                <View style={styles.statusDot}></View>
                Online
              </Text>
            </View>
          </View>

          {/* Messages */}
          <ScrollView
            ref={messagesEndRef}
            style={styles.messagesContainer}
            contentContainerStyle={styles.messagesContentContainer}
            showsVerticalScrollIndicator={false}
          >
            {messages.map((msg, idx) => (
              <ChatMessage key={msg.id} message={msg} isOwn={msg.isOwn} index={idx} />
            ))}
            {isTyping && <TypingIndicator />}
            <View style={{ height: 10 }} />
          </ScrollView>

          {/* Input */}
          <View style={styles.inputContainer}>
            <TouchableOpacity style={styles.inputEmojiButton}>
              <Smile size={24} color="#6B7280" />
            </TouchableOpacity>
            <View style={styles.textInputWrapper}>
              <TextInput
                value={inputText}
                onChangeText={setInputText}
                placeholder="Type a message..."
                placeholderTextColor="#6B7280"
                style={styles.textInput}
                multiline
                onSubmitEditing={handleSubmitEditing}
                returnKeyType="send"
              />
            </View>
            <TouchableOpacity
              onPress={handleSend}
              disabled={isSending || inputText.trim() === ''}
              style={[
                styles.sendButton,
                inputText.trim() === '' ? styles.sendButtonDisabled : styles.sendButtonEnabled,
                isSending && styles.sendButtonSending,
              ]}
            >
              <Send size={20} color="white" />
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#EEF2FF',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  mainContainer: {
    flex: 1,
  },
  header: {
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    paddingHorizontal: 24,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderBottomWidth: 1,
    borderColor: '#F3F4F6',
  },
  backButton: {
    marginRight: 8,
    padding: 8,
    borderRadius: 9999,
  },
  backIcon: {
    transform: [{ rotate: '180deg' }], // rotate-180
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerAvatarText: {
    color: 'white',
    fontWeight: '600',
  },
  headerTitle: {
    fontWeight: '600',
    color: '#1F2937',
  },
  headerStatus: {
    fontSize: 12,
    color: '#22C55E',
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    backgroundColor: '#22C55E',
    borderRadius: 4,
    marginRight: 4,
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  messagesContentContainer: {
    paddingBottom: 20,
  },
  inputContainer: {
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderColor: '#F3F4F6',
    paddingHorizontal: 24,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
  },
  inputEmojiButton: {
    padding: 8,
    borderRadius: 9999,
    marginBottom: 4,
  },
  textInputWrapper: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  textInput: {
    width: '100%',
    minHeight: 20,
    maxHeight: 120,
    color: '#1F2937',
  },
  sendButton: {
    padding: 12,
    borderRadius: 9999,
    marginBottom: 4,
  },
  sendButtonDisabled: {
    backgroundColor: '#D1D5DB',
  },
  sendButtonEnabled: {
    backgroundColor: '#6366F1',
  },
  sendButtonSending: {
    // Add pulsing effect here if needed
  },
});

export default ChatScreen;