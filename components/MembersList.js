// // components/MembersList.js
// import React, { useState } from 'react';
// import { View, Text, StyleSheet, ScrollView, SafeAreaView, Animated, Easing } from 'react-native';
// import MemberCard from './MemberCard';
// import ProfileScreen from './ProfileScreen'; // Import ProfileScreen here
// import { LinearGradient } from 'expo-linear-gradient';

// const MembersList = ({ onSelectMember }) => {
//   const [members, setMembers] = useState([
//     { id: 1, name: 'Sarah Johnson', lastMessage: 'That sounds exciting! What kind of...', time: '10:32 AM', unread: 3, online: true, color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', location: 'NY, New York', phone: '+1 (555) 123-4567', email: 'sarah.j@email.com', followers: 1501, following: 792 },
//     { id: 2, name: 'Mike Chen', lastMessage: 'See you tomorrow!', time: 'Yesterday', unread: 0, online: true, color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', location: 'San Francisco, CA', phone: '+1 (555) 234-5678', email: 'mike.chen@email.com', followers: 2340, following: 456 },
//     { id: 3, name: 'Emily Davis', lastMessage: 'Thanks for your help 😊', time: 'Yesterday', unread: 1, online: false, color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', location: 'Los Angeles, CA', phone: '+1 (555) 345-6789', email: 'emily.d@email.com', followers: 892, following: 1023 },
//     { id: 4, name: 'John Smith', lastMessage: 'How about lunch?', time: 'Monday', unread: 0, online: true, color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', location: 'Chicago, IL', phone: '+1 (555) 456-7890', email: 'john.smith@email.com', followers: 3456, following: 234 },
//     { id: 5, name: 'Lisa Brown', lastMessage: 'The meeting is at 3 PM', time: 'Sunday', unread: 2, online: false, color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', location: 'Austin, TX', phone: '+1 (555) 567-8901', email: 'lisa.b@email.com', followers: 678, following: 890 },
//     { id: 6, name: 'David Wilson', lastMessage: 'Great work on the project!', time: 'Saturday', unread: 0, online: true, color: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)', location: 'Seattle, WA', phone: '+1 (555) 678-9012', email: 'david.w@email.com', followers: 4521, following: 567 },
//   ]);

//   const [viewingProfile, setViewingProfile] = useState(null); // New state to manage profile view

//   const handleDelete = (id) => {
//     setMembers(members.filter(m => m.id !== id));
//   };

//   const handleViewProfile = (member) => {
//     setViewingProfile(member);
//   };

//   const handleBackToMembersList = () => {
//     setViewingProfile(null);
//   };

//   const handleOpenChatFromProfile = () => {
//     // This will trigger the onSelectMember in App.js, which then navigates to ChatScreen
//     onSelectMember(viewingProfile);
//     setViewingProfile(null); // Close profile screen
//   };

//   // If we are viewing a profile, render the ProfileScreen
//   if (viewingProfile) {
//     return (
//       <ProfileScreen
//         member={viewingProfile}
//         onBack={handleBackToMembersList} // Go back to MembersList
//         onOpenChat={handleOpenChatFromProfile} // Open chat via App.js's onSelectMember
//       />
//     );
//   }

//   // Otherwise, render the MembersList itself
//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <LinearGradient
//         colors={['#EEF2FF', '#F5EEFF', '#FDF2F8']} // from-indigo-50 via-purple-50 to-pink-50 approximated
//         style={styles.container}
//       >
//         <View style={styles.header}>
//           <Text style={styles.headerTitle}>Messages</Text>
//           <Text style={styles.headerSubtitle}>{members.length} conversations</Text>
//         </View>

//         <ScrollView style={styles.listContainer}>
//           <View style={styles.dividerContainer}>
//             {members.map((member, idx) => (
//               <MemberCard
//                 key={member.id}
//                 member={member}
//                 index={idx}
//                 onDelete={handleDelete}
//                 onSelect={onSelectMember} // Still pass to MemberCard for direct chat
//                 onViewProfile={handleViewProfile} // Pass new prop to view profile
//               />
//             ))}
//           </View>
//         </ScrollView>

//         <View style={styles.footer}>
//           <Text style={styles.footerText}>Swipe left on a conversation to delete • Tap avatar to view profile</Text>
//         </View>
//       </LinearGradient>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: '#EEF2FF', // Base color if gradient not working or for testing
//   },
//   container: {
//     flex: 1,
//     justifyContent: 'space-between',
//   },
//   header: {
//     backgroundColor: 'white',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//     elevation: 3,
//     paddingHorizontal: 24, // px-6
//     paddingVertical: 24, // py-6
//     borderBottomWidth: 1,
//     borderColor: '#F3F4F6', // border-gray-100
//   },
//   headerTitle: {
//     fontSize: 24, // text-2xl
//     fontWeight: 'bold',
//     color: '#1F2937', // text-gray-800
//   },
//   headerSubtitle: {
//     fontSize: 14, // text-sm
//     color: '#6B7280', // text-gray-500
//     marginTop: 4, // mt-1
//   },
//   listContainer: {
//     flex: 1,
//     // overflow-y-auto is implicit with ScrollView
//   },
//   dividerContainer: {
//     // divide-y divide-gray-100 is handled by borderBottomWidth in MemberCardWrapper
//   },
//   footer: {
//     backgroundColor: 'white',
//     borderTopWidth: 1,
//     borderColor: '#F3F4F6', // border-gray-100
//     paddingHorizontal: 24, // px-6
//     paddingVertical: 12, // py-3
//     alignItems: 'center', // text-center
//   },
//   footerText: {
//     fontSize: 12, // text-xs
//     color: '#9CA3AF', // text-gray-400
//   },
// });

// export default MembersList;
import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, Animated, Easing } from 'react-native';
import { ChevronRight, Trash2, User } from 'lucide-react-native'; // Import necessary icons for MemberCard
import { LinearGradient } from 'expo-linear-gradient';

// --- Start: MemberCard Component (Moved here for self-containment and clarity) ---
const MemberCard = ({ member, index, onDelete, onSelect, onViewProfile }) => {
  const [dragX] = useState(new Animated.Value(0));
  const [isDeleting, setIsDeleting] = useState(false);
  const startX = useRef(0);
  const cardRef = useRef(null);

  const opacity = useRef(new Animated.Value(0)).current;
  const translateX = useRef(new Animated.Value(-300)).current; // Start off-screen left

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 500,
      delay: index * 100,
      useNativeDriver: true,
    }).start();
    Animated.timing(translateX, {
      toValue: 0,
      duration: 500,
      delay: index * 100,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  }, [index]);

  const handlePanResponder = useRef(
    // A simplified pan responder for demonstration.
    // For a robust solution, you'd use `PanResponder` from 'react-native'.
    // This example uses basic touch events for conceptual clarity in a single file.
  ).current;

  // Basic touch handling for swipe (conceptual, for full functionality use PanResponder)
  const handleTouchStart = (e) => {
    startX.current = e.nativeEvent.pageX;
    dragX.stopAnimation(); // Stop any ongoing animation
  };

  const handleTouchMove = (e) => {
    const currentX = e.nativeEvent.pageX;
    const diff = currentX - startX.current;
    if (diff < 0) { // Only allow swiping left
      dragX.setValue(Math.max(diff, -100));
    }
  };

  const handleTouchEnd = () => {
    dragX.flattenOffset(); // Apply the offset
    if (dragX._value < -60) {
      setIsDeleting(true);
      Animated.timing(dragX, {
        toValue: -300, // Animate out to the left
        duration: 300,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }).start(() => onDelete(member.id));
    } else {
      Animated.spring(dragX, {
        toValue: 0,
        useNativeDriver: true,
      }).start();
    }
  };

  const handleAvatarPress = () => {
    onViewProfile(member);
  };

  return (
    <Animated.View
      ref={cardRef}
      style={[
        stylesMemberCard.wrapper,
        { opacity: opacity, transform: [{ translateX: translateX }] },
        isDeleting && stylesMemberCard.deletingWrapper,
      ]}
    >
      <View style={stylesMemberCard.deleteButtonContainer}>
        <Trash2 size={24} color="white" />
      </View>
      
      <Animated.View
        style={[
          stylesMemberCard.card,
          { transform: [{ translateX: dragX }] },
        ]}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <TouchableOpacity style={stylesMemberCard.avatarTouchable} onPress={handleAvatarPress}>
          <LinearGradient
            colors={member.color.includes('gradient') ? extractGradientColors(member.color) : [member.color, member.color]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={stylesMemberCard.avatar}
          >
            <Text style={stylesMemberCard.avatarText}>{member.name.charAt(0)}</Text>
          </LinearGradient>
          {member.online && (
            <View style={stylesMemberCard.onlineIndicator}></View>
          )}
        </TouchableOpacity>
        
        <TouchableOpacity style={stylesMemberCard.infoContainer} onPress={() => onSelect(member)}>
          <Text style={stylesMemberCard.name}>{member.name}</Text>
          <Text style={stylesMemberCard.lastMessage} numberOfLines={1}>{member.lastMessage}</Text>
        </TouchableOpacity>
        
        <View style={stylesMemberCard.metaContainer}>
          <Text style={stylesMemberCard.time}>{member.time}</Text>
          {member.unread > 0 && (
            <View style={stylesMemberCard.unreadBadge}>
              <Text style={stylesMemberCard.unreadText}>{member.unread}</Text>
            </View>
          )}
          <ChevronRight size={20} color="#9CA3AF" />
        </View>
      </Animated.View>
    </Animated.View>
  );
};

// Helper function to extract colors from a linear-gradient string
const extractGradientColors = (gradientString) => {
  const match = gradientString.match(/linear-gradient\(\d+deg, (.+) (\d+)%, (.+) (\d+)%\)/);
  if (match && match[1] && match[3]) {
    return [match[1].trim(), match[3].trim()];
  }
  // Default fallback colors
  return ['#667eea', '#764ba2'];
};

const stylesMemberCard = StyleSheet.create({
  wrapper: {
    overflow: 'hidden',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6', // Similar to divide-y
  },
  deletingWrapper: {
    // Styles for when the card is deleting, e.g., shrinking or fading out
    // Opacity and translateX are handled by Animated values
  },
  deleteButtonContainer: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 96, // w-24
    backgroundColor: '#EF4444', // bg-red-500
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24, // px-6
    paddingVertical: 16, // py-4
  },
  avatarTouchable: {
    position: 'relative',
  },
  avatar: {
    width: 56, // w-14
    height: 56, // h-14
    borderRadius: 28, // rounded-full
    alignItems: 'center',
    justifyContent: 'center',
    // hover:scale-110 not directly applicable, would need Animated for press effect
  },
  avatarText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 18, // text-lg
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 16, // w-4
    height: 16, // h-4
    backgroundColor: '#22C55E', // bg-green-500
    borderRadius: 8, // rounded-full
    borderWidth: 2,
    borderColor: 'white',
  },
  infoContainer: {
    flex: 1,
    marginLeft: 16, // ml-4
  },
  name: {
    fontWeight: '600',
    color: '#1F2937', // text-gray-800
  },
  lastMessage: {
    fontSize: 14, // text-sm
    color: '#6B7280', // text-gray-500
  },
  metaContainer: {
    alignItems: 'flex-end',
    marginLeft: 16, // ml-4
  },
  time: {
    fontSize: 12, // text-xs
    color: '#9CA3AF', // text-gray-400
    marginBottom: 4, // mb-1
  },
  unreadBadge: {
    width: 20, // w-5
    height: 20, // h-5
    backgroundColor: '#9333EA', // bg-purple-600
    borderRadius: 10, // rounded-full
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 'auto', // ml-auto
  },
  unreadText: {
    fontSize: 12, // text-xs
    color: 'white',
    fontWeight: '600',
  },
});
// --- End: MemberCard Component ---


// --- Start: ProfileScreen Component (Placeholder - assuming it's in ProfileScreen.js as discussed) ---
// If ProfileScreen is in a separate file, make sure to import it correctly
// For this example, I'm including a simplified placeholder.
// In a real app, you would import the full ProfileScreen from its file.
import ProfileScreen from './ProfileScreen'; // Assuming ProfileScreen.js is in the same directory
// --- End: ProfileScreen Component ---

const MembersList = ({ onSelectMember }) => {
  const [members, setMembers] = useState([
    { id: 1, name: 'Sarah Johnson', lastMessage: 'That sounds exciting! What kind of...', time: '10:32 AM', unread: 3, online: true, color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', location: 'NY, New York', phone: '+1 (555) 123-4567', email: 'sarah.j@email.com', followers: 1501, following: 792 },
    { id: 2, name: 'Mike Chen', lastMessage: 'See you tomorrow!', time: 'Yesterday', unread: 0, online: true, color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', location: 'San Francisco, CA', phone: '+1 (555) 234-5678', email: 'mike.chen@email.com', followers: 2340, following: 456 },
    { id: 3, name: 'Emily Davis', lastMessage: 'Thanks for your help 😊', time: 'Yesterday', unread: 1, online: false, color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', location: 'Los Angeles, CA', phone: '+1 (555) 345-6789', email: 'emily.d@email.com', followers: 892, following: 1023 },
    { id: 4, name: 'John Smith', lastMessage: 'How about lunch?', time: 'Monday', unread: 0, online: true, color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', location: 'Chicago, IL', phone: '+1 (555) 456-7890', email: 'john.smith@email.com', followers: 3456, following: 234 },
    { id: 5, name: 'Lisa Brown', lastMessage: 'The meeting is at 3 PM', unread: 2, online: false, color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', location: 'Austin, TX', phone: '+1 (555) 567-8901', email: 'lisa.b@email.com', followers: 678, following: 890 },
    { id: 6, name: 'David Wilson', lastMessage: 'Great work on the project!', time: 'Saturday', unread: 0, online: true, color: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)', location: 'Seattle, WA', phone: '+1 (555) 678-9012', email: 'david.w@email.com', followers: 4521, following: 567 },
  ]);

  const [viewingProfile, setViewingProfile] = useState(null); // State to manage profile view

  const handleDelete = (id) => {
    // Filter out the deleted member after the animation
    setMembers(prevMembers => prevMembers.filter(m => m.id !== id));
  };

  const handleViewProfile = (member) => {
    setViewingProfile(member);
  };

  const handleBackToMembersList = () => {
    setViewingProfile(null);
  };

  const handleOpenChatFromProfile = (member) => {
    // This will trigger the onSelectMember in App.js (or parent), which then navigates to ChatScreen
    onSelectMember(member);
    setViewingProfile(null); // Close profile screen
  };

  // If we are viewing a profile, render the ProfileScreen
  if (viewingProfile) {
    return (
      <ProfileScreen
        member={viewingProfile}
        onBack={handleBackToMembersList} // Go back to MembersList
        onOpenChat={() => handleOpenChatFromProfile(viewingProfile)} // Open chat for the current profile
      />
    );
  }

  // Otherwise, render the MembersList itself
  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#EEF2FF', '#F5EEFF', '#FDF2F8']} // from-indigo-50 via-purple-50 to-pink-50 approximated
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.container}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Messages</Text>
          <Text style={styles.headerSubtitle}>{members.length} conversations</Text>
        </View>

        <ScrollView style={styles.listContainer}>
          <View style={styles.dividerContainer}>
            {members.map((member, idx) => (
              <MemberCard
                key={member.id}
                member={member}
                index={idx}
                onDelete={handleDelete}
                onSelect={onSelectMember} // Still pass to MemberCard for direct chat
                onViewProfile={handleViewProfile} // Pass new prop to view profile
              />
            ))}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Swipe left on a conversation to delete • Tap avatar to view profile</Text>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#EEF2FF', // Base color if gradient not working or for testing
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  header: {
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    paddingHorizontal: 24, // px-6
    paddingVertical: 24, // py-6
    borderBottomWidth: 1,
    borderColor: '#F3F4F6', // border-gray-100
  },
  headerTitle: {
    fontSize: 24, // text-2xl
    fontWeight: 'bold',
    color: '#1F2937', // text-gray-800
  },
  headerSubtitle: {
    fontSize: 14, // text-sm
    color: '#6B7280', // text-gray-500
    marginTop: 4, // mt-1
  },
  listContainer: {
    flex: 1,
  },
  dividerContainer: {
    // MemberCard handles its own bottom border
  },
  footer: {
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderColor: '#F3F4F6', // border-gray-100
    paddingHorizontal: 24, // px-6
    paddingVertical: 12, // py-3
    alignItems: 'center', // text-center
  },
  footerText: {
    fontSize: 12, // text-xs
    color: '#9CA3AF', // text-gray-400
  },
});

export default MembersList;