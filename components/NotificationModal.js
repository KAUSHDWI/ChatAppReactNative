// components/NotificationModal.js
import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, Animated, Easing } from 'react-native';
import { CheckCircle, XCircle, Info, X } from 'lucide-react-native'; // Icons for different notification types
import { LinearGradient } from 'expo-linear-gradient';

const NotificationModal = ({
  isVisible,
  onClose,
  type = 'info', // 'success', 'error', 'info'
  title,
  message,
  buttonText = 'Got It',
}) => {
  const scaleAnim = React.useRef(new Animated.Value(0.7)).current;
  const opacityAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (isVisible) {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 7, // controls "bounciness"
          tension: 40, // controls speed
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 200,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      scaleAnim.setValue(0.7); // Reset for next appearance
      opacityAnim.setValue(0);
    }
  }, [isVisible]);

  let iconComponent;
  let iconColor;
  let gradientColors; // For the header of the modal if desired

  switch (type) {
    case 'success':
      iconComponent = <CheckCircle size={36} color="white" />;
      iconColor = '#c245ecea'; // green-500
      gradientColors = ['#ca3cddff', '#c356cdff']; // green-500 to green-600
      break;
    case 'error':
      iconComponent = <XCircle size={36} color="white" />;
      iconColor = '#EF4444'; // red-500
      gradientColors = ['#EF4444', '#DC2626']; // red-500 to red-600
      break;
    case 'info':
    default:
      iconComponent = <Info size={36} color="white" />;
      iconColor = '#3B82F6'; // blue-500  
      gradientColors = ['#3B82F6', '#2563EB']; // blue-500 to blue-600
      break;
  }

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose}
    >
      <View style={styles.centeredView}>
        <Animated.View
          style={[
            styles.modalView,
            { transform: [{ scale: scaleAnim }], opacity: opacityAnim },
          ]}
        >
          <LinearGradient
            colors={gradientColors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.modalHeader}
          >
            {iconComponent}
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <X size={20} color="white" />
            </TouchableOpacity>
          </LinearGradient>

          <View style={styles.modalBody}>
            <Text style={styles.modalTitle}>{title}</Text>
            <Text style={styles.modalMessage}>{message}</Text>

            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: iconColor }]}
              onPress={onClose}
            >
              <Text style={styles.actionButtonText}>{buttonText}</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)', // Semi-transparent overlay
  },
  modalView: {
    width: '80%',
    maxWidth: 350,
    backgroundColor: 'white',
    borderRadius: 12,
    overflow: 'hidden', // Ensures gradient header doesn't spill
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.30,
    shadowRadius: 4.65,
    elevation: 8,
  },
  modalHeader: {
    paddingVertical: 24, // py-6
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    padding: 5,
  },
  modalBody: {
    padding: 20,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 10,
    textAlign: 'center',
  },
  modalMessage: {
    fontSize: 15,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 20,
  },
  actionButton: {
    width: '80%',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default NotificationModal;