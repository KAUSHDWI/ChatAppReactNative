import React, { useState, useEffect } from 'react';
import { View, StyleSheet,SafeAreaView} from 'react-native';
import SplashScreen from './components/SplashScreen';
import MembersList from './components/MembersList';
import ChatScreen from './components/ChatScreen';
import LoginScreen from './components/LoginScreen';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('Login'); // Default to 'Login' if not authenticated
  const [selectedMember, setSelectedMember] = useState(null);

  useEffect(() => {
    const checkAuthStatus = async () => {
      // Simulate checking local storage for a token
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // For this demo, always start as NOT authenticated to show the login screen
      const userIsAuthenticated = false; 
      setIsAuthenticated(userIsAuthenticated);

      if (userIsAuthenticated) {
        setCurrentScreen('MembersList');
      } else {
        setCurrentScreen('Login');
      }
    };

    if (!showSplash) {
      checkAuthStatus();
    }
  }, [showSplash]); // Re-run when splash screen finishes

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentScreen('MembersList'); // Navigate to MembersList after successful login
  };

  const handleSelectMember = (member) => {
    setSelectedMember(member);
    setCurrentScreen('ChatScreen'); // Navigate to ChatScreen when a member is selected
  };

  const handleBackToMembersList = () => {
    setSelectedMember(null);
    setCurrentScreen('MembersList'); // Navigate back to MembersList
  };

  let content;
  if (showSplash) {
    content = <SplashScreen onComplete={handleSplashComplete} />;
  } else if (!isAuthenticated) {
    content = <LoginScreen onLogin={handleLogin} />;
  } else {
    // Authenticated user
    switch (currentScreen) {
      case 'ChatScreen':
        // ChatScreen requires a selectedMember
        content = <ChatScreen member={selectedMember} onBack={handleBackToMembersList} />;
        break;
      case 'MembersList':
      default:
        // MembersList now handles its own internal navigation to ProfileScreen
        // It receives `onSelectMember` to navigate to ChatScreen when a chat is tapped.
        content = <MembersList onSelectMember={handleSelectMember} />;
        break;
    }
  }

  return (
    <View style={styles.appContainer}>
      {content}
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
  },
});