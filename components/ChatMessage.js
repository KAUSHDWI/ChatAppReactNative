// components/ChatMessage.js
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { User } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient'; // Optional: for gradient avatars/bubbles

const ChatMessage = ({ message, isOwn, index }) => {
  const translateYAnim = useRef(new Animated.Value(20)).current; // For translate-y-4 (4*5 = 20)
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(translateYAnim, {
      toValue: 0,
      duration: 500,
      delay: index * 100,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
    Animated.timing(opacityAnim, {
      toValue: 1,
      duration: 500,
      delay: index * 100,
      useNativeDriver: true,
    }).start();
  }, [index]);

  return (
    <Animated.View
      style={[
        styles.messageContainer,
        isOwn ? styles.ownMessageContainer : styles.otherMessageContainer,
        { transform: [{ translateY: translateYAnim }], opacity: opacityAnim },
      ]}
    >
      {!isOwn && (
        // Avatar for other user
        <LinearGradient
          colors={['#C084FC', '#EC4899']} // from-purple-400 to-pink-400
          start={[0, 0]}
          end={[1, 1]}
          style={styles.avatarOther}
        >
          <User size={16} color="white" />
        </LinearGradient>
      )}
      <View
        style={[
          styles.messageBubble,
          isOwn ? styles.ownMessageBubble : styles.otherMessageBubble,
        ]}
      >
        <Text style={[styles.messageText, isOwn ? styles.ownMessageText : styles.otherMessageText]}>
          {message.text}
        </Text>
        <Text style={[styles.messageTime, isOwn ? styles.ownMessageTime : styles.otherMessageTime]}>
          {message.time}
        </Text>
      </View>
      {isOwn && (
        // Avatar for own user
        <LinearGradient
          colors={['#60A5FA', '#C084FC']} // from-blue-400 to-purple-400
          start={[0, 0]}
          end={[1, 1]}
          style={styles.avatarOwn}
        >
          <User size={16} color="white" />
        </LinearGradient>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 16, // mb-4 (4*4 = 16)
    alignItems: 'flex-end', // Aligns avatars and bubbles nicely
  },
  ownMessageContainer: {
    justifyContent: 'flex-end',
  },
  otherMessageContainer: {
    justifyContent: 'flex-start',
  },
  avatarOther: {
    width: 32, // w-8
    height: 32, // h-8
    borderRadius: 16, // rounded-full
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8, // mr-2
    flexShrink: 0,
  },
  avatarOwn: {
    width: 32, // w-8
    height: 32, // h-8
    borderRadius: 16, // rounded-full
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8, // ml-2
    flexShrink: 0,
  },
  messageBubble: {
    maxWidth: '70%',
    borderRadius: 16, // rounded-2xl
    paddingHorizontal: 16, // px-4
    paddingVertical: 8, // py-2
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 }, // shadow-lg
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5, // For Android shadow
  },
  ownMessageBubble: {
    backgroundColor: '#6366F1', // Using single color approximation for bg-gradient-to-r from-blue-500 to-purple-600
    color: 'white',
    borderBottomRightRadius: 4, // rounded-br-sm
  },
  otherMessageBubble: {
    backgroundColor: 'white',
    color: '#374151', // text-gray-800
    borderBottomLeftRadius: 4, // rounded-bl-sm
  },
  messageText: {
    fontSize: 14, // text-sm
  },
  ownMessageText: {
    color: 'white',
  },
  otherMessageText: {
    color: '#374151', // text-gray-800
  },
  messageTime: {
    fontSize: 12, // text-xs
    marginTop: 4, // mt-1
    alignSelf: 'flex-end',
  },
  ownMessageTime: {
    color: 'rgba(255, 255, 255, 0.7)', // text-blue-100 (approximated)
  },
  otherMessageTime: {
    color: '#6B7280', // text-gray-500
  },
});

export default ChatMessage;