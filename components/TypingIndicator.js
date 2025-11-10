// components/TypingIndicator.js
import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { User } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient'; // Optional: for gradient avatar

const TypingIndicator = () => {
  const dotAnims = useRef([new Animated.Value(0), new Animated.Value(0), new Animated.Value(0)]).current;

  useEffect(() => {
    const startAnimations = () => {
      dotAnims.forEach((anim, i) => {
        Animated.loop(
          Animated.sequence([
            Animated.delay(i * 150), // Stagger delay
            Animated.timing(anim, {
              toValue: -5, // Move up by 5 units
              duration: 300,
              easing: Easing.ease,
              useNativeDriver: true,
            }),
            Animated.timing(anim, {
              toValue: 0, // Move back down
              duration: 300,
              easing: Easing.ease,
              useNativeDriver: true,
            }),
            Animated.delay(500 - (i * 150)), // Ensure consistent loop timing
          ])
        ).start();
      });
    };

    startAnimations();

    return () => {
      dotAnims.forEach(anim => anim.stopAnimation());
    };
  }, []);

  return (
    <View style={styles.typingIndicatorContainer}>
      <LinearGradient
        colors={['#C084FC', '#EC4899']} // from-purple-400 to-pink-400
        start={[0, 0]}
        end={[1, 1]}
        style={styles.avatar}
      >
        <User size={16} color="white" />
      </LinearGradient>
      <View style={styles.bubble}>
        <View style={styles.dotsWrapper}>
          {dotAnims.map((anim, i) => (
            <Animated.View
              key={i}
              style={[
                styles.dot,
                { transform: [{ translateY: anim }] }
              ]}
            />
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  typingIndicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 16, // mb-4
  },
  avatar: {
    width: 32, // w-8
    height: 32, // h-8
    borderRadius: 16, // rounded-full
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8, // mr-2
  },
  bubble: {
    backgroundColor: 'white',
    borderRadius: 16, // rounded-2xl
    borderBottomLeftRadius: 4, // rounded-bl-sm
    paddingHorizontal: 16, // px-4
    paddingVertical: 12, // py-3
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  dotsWrapper: {
    flexDirection: 'row',
    gap: 4, // space-x-1
  },
  dot: {
    width: 8, // w-2
    height: 8, // h-2
    backgroundColor: '#9CA3AF', // gray-400
    borderRadius: 4, // rounded-full
  },
});

export default TypingIndicator;