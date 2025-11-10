// components/SplashScreen.js
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { MessageCircle } from 'lucide-react-native'; // Import from lucide-react-native
import { LinearGradient } from 'expo-linear-gradient';

const SplashScreen = ({ onComplete }) => {
  const [stage, setStage] = useState(0);
  const scaleAnim = useRef(new Animated.Value(0.5)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const translateYAnim = useRef(new Animated.Value(4)).current;
  const dotOpacities = useRef([new Animated.Value(0), new Animated.Value(0), new Animated.Value(0)]).current;

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setStage(1);
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 700,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }).start();
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }).start();
    }, 100);

    const timer2 = setTimeout(() => {
      setStage(2);
      Animated.timing(translateYAnim, {
        toValue: 0,
        duration: 700,
        delay: 300,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }).start();
    }, 800);

    const timer3 = setTimeout(() => {
      setStage(3);
      dotOpacities.forEach((anim, i) => {
        Animated.sequence([
          Animated.delay(i * 150),
          Animated.timing(anim, {
            toValue: 1,
            duration: 100,
            useNativeDriver: true,
          }),
          Animated.loop(
            Animated.sequence([
              Animated.timing(anim, { toValue: 0.3, duration: 400, useNativeDriver: true }),
              Animated.timing(anim, { toValue: 1, duration: 400, useNativeDriver: true }),
            ]),
            { iterations: -1 }
          ),
        ]).start();
      });
    }, 1500);

    const timer4 = setTimeout(() => onComplete(), 2200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

return (
  <LinearGradient
    colors={['#8B5CF6', '#EC4899', '#3B82F6']} // from-purple-600 via-pink-500 to-blue-500
    style={styles.splashContainer}
  >
    <View style={styles.splashContent}>
      <Animated.View
      style={[
        styles.iconWrapper,
        { transform: [{ scale: scaleAnim }], opacity: opacityAnim },
      ]}
    >
          <View style={styles.iconBackground}>
            <MessageCircle size={48} color="#8B5CF6" />
          </View>
          {stage >= 2 && (
            <>
              {/* React Native doesn't have direct CSS pseudo-elements or multiple layers for ping easily,
                  so we'll approximate with two animated views for the ping effect. */}
              <Animated.View style={[styles.pingDot, styles.pingDot1]} />
              <Animated.View style={[styles.pingDot, styles.pingDot2]} />
            </>
          )}
        </Animated.View>

        <Animated.View
          style={[
            styles.textContainer,
            { transform: [{ translateY: translateYAnim }], opacity: stage >= 2 ? 1 : 0 },
          ]}
        >
          <Text style={styles.title}>ChatFlow</Text>
          <Text style={styles.subtitle}>Connect & Communicate</Text>
        </Animated.View>

        {stage >= 3 && (
          <View style={styles.dotsContainer}>
            {dotOpacities.map((anim, i) => (
              <Animated.View
                key={i}
                style={[styles.dot, { opacity: anim }]}
              />
            ))}
          </View>
        )}
      </View>
    </LinearGradient>
  );
}


const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'white', // Placeholder, you'd use a linear gradient library for the exact effect
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 50,
  },
  splashContent: {
    alignItems: 'center',
  },
  iconWrapper: {
    position: 'relative',
    // transform: [{ scale: 0.5 }], // Initial scale handled by Animated.Value
    // opacity: 0, // Initial opacity handled by Animated.Value
  },
  iconBackground: {
    width: 96, // 24 * 4
    height: 96, // 24 * 4
    backgroundColor: 'white',
    borderRadius: 24, // 3xl
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 }, // shadow-2xl
    shadowOpacity: 0.25, // shadow-2xl
    shadowRadius: 10, // shadow-2xl
    elevation: 20, // For Android shadow
    alignItems: 'center',
    justifyContent: 'center',
  },
  pingDot: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#4ade80', // green-400
    borderWidth: 4,
    borderColor: 'white',
  },
  pingDot1: {
    top: -8, // -top-2 (assuming 1 unit = 4px, so -8px)
    right: -8, // -right-2
    // For ping, you'd typically use `Animated.loop` with `Animated.sequence` for scale and opacity.
    // This is a static representation.
  },
  pingDot2: {
    top: -8,
    right: -8,
    // This is the inner, non-animated dot.
  },
  textContainer: {
    marginTop: 32, // mt-8
    // opacity: 0, // Initial opacity handled by Animated.Value
    // transform: [{ translateY: 16 }], // Initial translateY handled by Animated.Value
  },
  title: {
    fontSize: 32, // 4xl
    fontWeight: 'bold',
    color: 'white', // text-white
    marginBottom: 8, // mb-2
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.8)', // text-white/80
    fontSize: 18, // lg
  },
  dotsContainer: {
    marginTop: 24, // mt-6
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 4, // space-x-1
  },
  dot: {
    width: 8, // w-2
    height: 8, // h-2
    backgroundColor: 'white',
    borderRadius: 4, // rounded-full
    // animation handled by Animated.View in component
  },
});

export default SplashScreen;