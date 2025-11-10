import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Send, User, Smile, MessageCircle, Trash2, ChevronRight,ChevronLeft, MapPin, Phone, Mail, MoreVertical, MessageSquare, Archive, Settings } from 'lucide-react-native';
 // Note the -native suffix

const ProfileScreen = ({ member, onBack, onOpenChat }) => {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // A small delay to allow for the initial screen transition
    setTimeout(() => setShowContent(true), 100);
  }, []);

  return (
    
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.headerButton}>
          <ChevronLeft size={24} color="#4B5563" /> 
          {/* ChevronRight rotated 180deg becomes ChevronLeft */}
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity style={styles.headerButton}>
          <MoreVertical size={24} color="#4B5563" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollViewContent}>
        {/* Profile Header */}
        <View
          style={[
            styles.profileHeader,
            showContent ? styles.profileHeaderVisible : styles.profileHeaderHidden,
          ]}
        >
          <View style={styles.avatarContainer}>
            <View
              style={[styles.avatar, { backgroundColor: member.color.includes('gradient') ? '#667eea' : member.color }]} // Simple fallback for gradient in RN
            >
              <Text style={styles.avatarText}>{member.name.charAt(0)}</Text>
            </View>
            {member.online && (
              <View style={styles.onlineIndicator}></View>
            )}
          </View>
          
          <Text style={styles.profileName}>{member.name}</Text>
          <View style={styles.locationContainer}>
            <MapPin size={16} color="#6B7280" style={styles.locationIcon} />
            <Text style={styles.locationText}>{member.location}</Text>
          </View>

          <View style={styles.statsContainer}>
           
            
          </View>
        </View>

        {/* Contact Info */}
        <View
          style={[
            styles.contactInfoCard,
            showContent ? styles.contactInfoVisible : styles.contactInfoHidden,
          ]}
        >
          <Text style={styles.cardTitle}>Contact Information</Text>
          
          <View style={styles.contactInfoList}>
            <View style={styles.contactInfoItem}>
              <View style={[styles.contactIconBg, { backgroundColor: '#DBEAFE' }]}>
                <Phone size={18} color="#2563EB" />
              </View>
              <View style={styles.contactInfoTextContainer}>
                <Text style={styles.contactInfoLabel}>Phone</Text>
                <Text style={styles.contactInfoValue}>{member.phone}</Text>
              </View>
            </View>

            <View style={styles.contactInfoItem}>
              <View style={[styles.contactIconBg, { backgroundColor: '#EDE9FE' }]}>
                <Mail size={18} color="#7C3AED" />
              </View>
              <View style={styles.contactInfoTextContainer}>
                <Text style={styles.contactInfoLabel}>Email</Text>
                <Text style={styles.contactInfoValue}>{member.email}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Actions */}
        <View
          style={[
            styles.actionsCard,
            showContent ? styles.actionsVisible : styles.actionsHidden,
          ]}
        >
          <TouchableOpacity 
            onPress={onOpenChat}
            style={styles.actionButton}
          >
            <View style={styles.actionButtonContent}>
              <MessageSquare size={20} color="#4B5563" style={styles.actionIcon} />
              <View style={styles.actionTextContainer}>
                <Text style={styles.actionTitle}>Chats</Text>
                <Text style={styles.actionSubtitle}>Check your chat history</Text>
              </View>
            </View>
            <ChevronRight size={20} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <View style={styles.actionButtonContent}>
              <Archive size={20} color="#4B5563" style={styles.actionIcon} />
              <View style={styles.actionTextContainer}>
                <Text style={styles.actionTitle}>Archived</Text>
                <Text style={styles.actionSubtitle}>Find your archived chats</Text>
              </View>
            </View>
            <ChevronRight size={20} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <View style={styles.actionButtonContent}>
              <Settings size={20} color="#4B5563" style={styles.actionIcon} />
              <View style={styles.actionTextContainer}>
                <Text style={styles.actionTitle}>Settings</Text>
                <Text style={styles.actionSubtitle}>Privacy and security</Text>
              </View>
            </View>
            <ChevronRight size={20} color="#9CA3AF" />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Button */}
      <View style={styles.bottomButtonContainer}>
        <TouchableOpacity
          onPress={onOpenChat}
          style={styles.sendMessageButton}
        >
          <Text style={styles.sendMessageButtonText}>Send Message</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EEF2FF', // from-indigo-50
  },
  header: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 1.5,
    elevation: 3,
    paddingHorizontal: 24,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  headerButton: {
    padding: 8,
    borderRadius: 9999, // full rounded
  },
  headerTitle: {
    fontWeight: '600',
    color: '#1F2937',
    fontSize: 18,
  },
  scrollViewContent: {
    flex: 1,
  },
  profileHeader: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignItems: 'center',
    // Transitions for opacity and translateY
    // React Native's Animated API would be used for more complex transitions
  },
  profileHeaderVisible: {
    opacity: 1,
    transform: [{ translateY: 0 }],
  },
  profileHeaderHidden: {
    opacity: 0,
    transform: [{ translateY: -32 }],
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 128,
    height: 128,
    borderRadius: 64, // half of width/height for full circle
    alignItems: 'center',
    justifyContent: 'center',
    // shadow properties for Android
    elevation: 10, 
    // shadow properties for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 36,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 24,
    height: 24,
    backgroundColor: '#22C55E',
    borderRadius: 12,
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },
  profileName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginTop: 16,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  locationIcon: {
    marginRight: 4,
  },
  locationText: {
    color: '#6B7280',
    fontSize: 14,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 32, // React Native uses 'gap' property directly
    marginTop: 24,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  contactInfoCard: {
    backgroundColor: '#FFFFFF',
    marginTop: 8,
    marginHorizontal: 0, // No horizontal margin needed as it's full width
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  contactInfoVisible: {
    opacity: 1,
    transform: [{ translateY: 0 }],
    transitionDelay: 100, // This is illustrative; proper Animated API would handle this
  },
  contactInfoHidden: {
    opacity: 0,
    transform: [{ translateY: 32 }],
  },
  cardTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    textTransform: 'uppercase',
    marginBottom: 16,
  },
  contactInfoList: {
    gap: 16,
  },
  contactInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contactIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactInfoTextContainer: {
    marginLeft: 16,
  },
  contactInfoLabel: {
    fontSize: 10,
    color: '#6B7280',
  },
  contactInfoValue: {
    color: '#1F2937',
    fontWeight: '500',
  },
  actionsCard: {
    backgroundColor: '#FFFFFF',
    marginTop: 8,
    paddingHorizontal: 24,
    paddingVertical: 8,
  },
  actionsVisible: {
    opacity: 1,
    transform: [{ translateY: 0 }],
    transitionDelay: 200, // This is illustrative
  },
  actionsHidden: {
    opacity: 0,
    transform: [{ translateY: 32 }],
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  actionButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIcon: {
    marginRight: 12,
  },
  actionTextContainer: {
    alignItems: 'flex-start',
  },
  actionTitle: {
    fontWeight: '500',
    color: '#1F2937',
  },
  actionSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
  bottomButtonContainer: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  sendMessageButton: {
    width: '100%',
    backgroundColor: '#4C51BF', // From blue-500 to purple-600, simplified to a single color
    paddingVertical: 16,
    borderRadius: 9999,
    alignItems: 'center',
    // Shadow for Android
    elevation: 8,
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  sendMessageButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
});

export default ProfileScreen;