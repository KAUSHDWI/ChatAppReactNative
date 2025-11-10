// components/LoginScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Mail, Lock } from 'lucide-react-native';
import SignUpScreen from './SignUpScreen'; // Import SignUpScreen (now a modal)
import NotificationModal from './NotificationModal'; // Import the new modal

const LoginScreen = ({ onLogin }) => { // onNavigateToSignUp will be handled internally
  const [email, setEmail] = useState('test@example.com'); // Pre-fill for demo
  const [password, setPassword] = useState('password'); // Pre-fill for demo
  const [loading, setLoading] = useState(false);
  const [inlineError, setInlineError] = useState(''); // For errors inside the form
  const [showSignUpModal, setShowSignUpModal] = useState(false); // State for SignUp modal
  const [notificationModal, setNotificationModal] = useState({ isVisible: false, type: 'info', title: '', message: '' });

  const handleLogin = async () => {
    setInlineError('');
    if (!email || !password) {
      setInlineError('Please enter both email and password.');
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      if (email === 'test@example.com' && password === 'password') {
        setNotificationModal({
          isVisible: true,
          type: 'success',
          title: 'Login Successful!',
          message: 'Welcome back to ChatFlow.',
        });
        onLogin(); // Navigate to main app after success notification
      } else {
        setInlineError('Invalid email or password.');
        setNotificationModal({
          isVisible: true,
          type: 'error',
          title: 'Login Failed',
          message: 'Please check your credentials and try again.',
        });
      }
    } catch (err) {
      console.error('Login error:', err);
      setInlineError('An unexpected error occurred. Please try again.');
      setNotificationModal({
        isVisible: true,
        type: 'error',
        title: 'Error',
        message: 'Could not connect to the server. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignUpSuccess = () => {
    setShowSignUpModal(false); // Close sign-up modal
    setNotificationModal({
      isVisible: true,
      type: 'success',
      title: 'Sign Up Successful!',
      message: 'You can now log in with your new account.',
    });
    // Optional: Pre-fill email with the one used for sign-up
    // setEmail(emailUsedForSignUp);
  };

  const closeNotificationModal = () => {
    setNotificationModal(prev => ({ ...prev, isVisible: false }));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#8B5CF6', '#EC4899', '#3B82F6']} // Splash screen gradient
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.fullScreenGradient}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardAvoidingView}
        >
          <View style={styles.contentCard}>
            <Text style={styles.title}>Welcome Back!</Text>
            <Text style={styles.subtitle}>Sign in to continue</Text>

            {inlineError ? <Text style={styles.inlineErrorText}>{inlineError}</Text> : null}

            <View style={styles.inputGroup}>
              <Mail size={20} color="#6B7280" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor="#9CA3AF"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
                editable={!loading}
              />
            </View>

            <View style={styles.inputGroup}>
              <Lock size={20} color="#6B7280" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="#9CA3AF"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                editable={!loading}
              />
            </View>

            <TouchableOpacity
              onPress={handleLogin}
              style={[styles.button, loading && styles.buttonDisabled]}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={styles.buttonText}>Log In</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setShowSignUpModal(true)} disabled={loading}>
              <Text style={styles.signUpPrompt}>
                Don't have an account? <Text style={styles.signUpLink}>Sign Up</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </LinearGradient>

      {/* SignUp Modal */}
      <SignUpScreen
        isVisible={showSignUpModal}
        onClose={() => setShowSignUpModal(false)}
        onSignUpSuccess={handleSignUpSuccess}
      />

      {/* Generic Notification Modal */}
      <NotificationModal
        isVisible={notificationModal.isVisible}
        onClose={closeNotificationModal}
        type={notificationModal.type}
        title={notificationModal.title}
        message={notificationModal.message}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  fullScreenGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyboardAvoidingView: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentCard: {
    width: '85%',
    maxWidth: 400,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 24,
  },
  inlineErrorText: {
    color: '#EF4444',
    marginBottom: 16,
    textAlign: 'center',
    fontSize: 14,
  },
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === 'ios' ? 14 : 10,
    marginBottom: 16,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
  },
  button: {
    width: '100%',
    backgroundColor: '#6366F1',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  buttonDisabled: {
    backgroundColor: '#A78BFA',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  signUpPrompt: {
    fontSize: 14,
    color: '#6B7280',
  },
  signUpLink: {
    color: '#6366F1',
    fontWeight: '600',
  },
});

export default LoginScreen;