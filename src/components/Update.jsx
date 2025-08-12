// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
//   TextInput,
// } from 'react-native';

// const Update = () => {
//   const [activeTab, setActiveTab] = useState('Posts');
//   const [showPollCard, setShowPollCard] = useState(false);
//   const [showPostCard, setShowPostCard] = useState(false);
//   const [pollQuestion, setPollQuestion] = useState('');
//   const [pollOptions, setPollOptions] = useState(['', '']);
//   const [postContent, setPostContent] = useState('');

//   const cancelPoll = () => {
//     setShowPollCard(false);
//     setPollQuestion('');
//     setPollOptions(['', '']);
//   };

//   const cancelPost = () => {
//     setShowPostCard(false);
//     setPostContent('');
//   };

//   const updateOption = (text, index) => {
//     const newOptions = [...pollOptions];
//     newOptions[index] = text;
//     setPollOptions(newOptions);
//   };

//   const addPollOption = () => {
//     setPollOptions([...pollOptions, '']);
//   };

//   return (
//     <ScrollView style={styles.container}>
//       {/* Tabs */}
//       <View style={styles.tabContainer}>
//         <TouchableOpacity
//           style={[styles.tabButton, activeTab === 'Posts' && styles.activeTab]}
//           onPress={() => {
//             setActiveTab('Posts');
//             setShowPollCard(false);
//             setShowPostCard(false);
//           }}
//         >
//           <Text
//             style={[styles.tabText, activeTab === 'Posts' && styles.activeText]}
//           >
//             Posts
//           </Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={[styles.tabButton, activeTab === 'Events' && styles.activeTab]}
//           onPress={() => {
//             setActiveTab('Events');
//             setShowPollCard(false);
//             setShowPostCard(false);
//           }}
//         >
//           <Text
//             style={[
//               styles.tabText,
//               activeTab === 'Events' && styles.activeText,
//             ]}
//           >
//             Events
//           </Text>
//         </TouchableOpacity>
//       </View>

//       {/* Buttons */}
//       {activeTab === 'Posts' && (
//         <View style={styles.buttonRow}>
//           <TouchableOpacity
//             style={styles.createButton}
//             onPress={() => {
//               setShowPostCard(true);
//               setShowPollCard(false);
//             }}
//           >
//             <Text style={styles.createButtonText}>➕ Create Post</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={styles.createButton}
//             onPress={() => {
//               setShowPollCard(true);
//               setShowPostCard(false);
//             }}
//           >
//             <Text style={styles.createButtonText}>📊 Create Poll</Text>
//           </TouchableOpacity>
//         </View>
//       )}

//       {/* Create Post Card */}
//       {activeTab === 'Posts' && showPostCard && (
//         <View style={styles.postCard}>
//           <View style={styles.userInfo}>
//             <View style={styles.avatar}>
//               <Text style={styles.avatarText}>P</Text>
//             </View>
//             <View style={styles.userDetails}>
//               <Text style={styles.userName}>pratultiwari</Text>
//               <Text style={styles.userEmail}>info@octavision.in</Text>
//             </View>
//           </View>

//           <TextInput
//             style={styles.postTextInput}
//             placeholder="What's in your mind..."
//             value={postContent}
//             onChangeText={setPostContent}
//             multiline={true}
//             numberOfLines={4}
//             textAlignVertical="top"
//           />

//           {/* Cancel / Post buttons */}
//           <View style={styles.postActions}>
//             <TouchableOpacity onPress={cancelPost} style={styles.cancelButton}>
//               <Text style={{ color: '#9ca3af' }}>Cancel</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={styles.postButton}>
//               <Text style={{ color: '#fff' }}>Post</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       )}

//       {/* Poll Card */}
//       {activeTab === 'Posts' && showPollCard && (
//         <View style={styles.postCard}>
//           <Text style={styles.userName}>Create Poll</Text>
//           <TextInput
//             style={styles.textInput}
//             placeholder="Your question."
//             value={pollQuestion}
//             onChangeText={setPollQuestion}
//           />

//           {pollOptions.map((option, index) => (
//             <TextInput
//               key={index}
//               style={styles.textInput}
//               placeholder={`Option ${index + 1}`}
//               value={option}
//               onChangeText={text => updateOption(text, index)}
//             />
//           ))}

//           {/* Cancel / Post buttons */}
//           <View style={styles.postActions}>
//             <TouchableOpacity onPress={cancelPoll} style={styles.cancelButton}>
//               <Text style={{ color: '#9ca3af' }}>Cancel</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={styles.postButton}>
//               <Text style={{ color: '#fff' }}>Post</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       )}

//       {/* Posts tab default message */}
//       {activeTab === 'Posts' && !showPollCard && !showPostCard && (
//         <View style={styles.postCard}>
//           <Text style={styles.postText}>Create your first poll 📊</Text>
//         </View>
//       )}

//       {/* Events tab content - Updated to match screenshot */}
//       {activeTab === 'Events' && (
//         <View style={styles.eventsContainer}>
//           <View style={styles.upcomingHeader}>
//             <Text style={styles.sectionTitle}>Upcoming Activity</Text>
//             <View style={styles.calendarIcon}>
//               <Text style={styles.calendarIconText}>📅</Text>
//             </View>
//           </View>

//           {/* Calendar Card */}
//           <View style={styles.calendarCard}>
//             <View style={styles.calendarHeader}>
//               <TouchableOpacity style={styles.navButton}>
//                 <Text style={styles.navButtonText}>‹</Text>
//               </TouchableOpacity>
//               <Text style={styles.calendarTitle}>July, 2025</Text>
//               <TouchableOpacity style={styles.navButton}>
//                 <Text style={styles.navButtonText}>›</Text>
//               </TouchableOpacity>
//             </View>

//             {/* Days of week */}
//             <View style={styles.weekHeader}>
//               {['MON', 'TUE', 'WED', 'THU', 'FRI', 'FRI'].map((day, index) => (
//                 <Text key={index} style={styles.dayHeader}>
//                   {day}
//                 </Text>
//               ))}
//             </View>

//             {/* Calendar dates */}
//             <View style={styles.datesRow}>
//               <View style={styles.blueTodayCell}>
//                 <Text style={styles.blueTodayText}>28</Text>
//               </View>
//               <View style={styles.pinkDateCell}>
//                 <Text style={styles.pinkDateText}>29</Text>
//               </View>
//               <View style={styles.pinkDateCell}>
//                 <Text style={styles.pinkDateText}>30</Text>
//               </View>
//               <View style={styles.grayDateCell}>
//                 <Text style={styles.grayDateText}>31</Text>
//               </View>
//               <View style={styles.lightGrayDateCell}>
//                 <Text style={styles.lightGrayDateText}>01</Text>
//               </View>
//               <View style={styles.lightGrayDateCell}>
//                 <Text style={styles.lightGrayDateText}>02</Text>
//               </View>
//             </View>
//           </View>

//           {/* No Data Available Card */}
//           <View style={styles.noDataCard}>
//             <Text style={styles.noDataText}>No Data Available</Text>
//           </View>
//         </View>
//       )}
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: '#f5f7fb',
//     flex: 1,
//   },
//   tabContainer: {
//     flexDirection: 'row',
//     backgroundColor: '#ffffff',
//     borderBottomWidth: 1,
//     borderColor: '#ddd',
//   },
//   tabButton: {
//     flex: 1,
//     paddingVertical: 16,
//     alignItems: 'center',
//   },
//   activeTab: {
//     borderBottomWidth: 2,
//     borderBottomColor: '#7C3AED',
//   },
//   tabText: {
//     color: '#6b7280',
//     fontWeight: '500',
//   },
//   activeText: {
//     color: '#7C3AED',
//     fontWeight: '600',
//   },
//   buttonRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     marginTop: 16,
//     paddingHorizontal: 16,
//   },
//   createButton: {
//     borderWidth: 1,
//     borderColor: '#d1d5db',
//     paddingVertical: 10,
//     paddingHorizontal: 16,
//     borderRadius: 10,
//     backgroundColor: '#fff',
//     elevation: 2,
//     alignSelf: 'flex-start',
//   },
//   createButtonText: {
//     color: '#7C3AED',
//     fontSize: 14,
//     fontWeight: '500',
//   },
//   postCard: {
//     // backgroundColor: '#ffffff',
//     // borderRadius: 16,
//     // marginTop: 24,
//     // padding: 16,
//     // marginHorizontal: 16,
//     // shadowColor: '#000',
//     // shadowOpacity: 0.1,
//     // shadowOffset: { width: 0, height: 2 },
//     // elevation: 4,
//     backgroundColor: '#FFFFFF',
//     borderRadius: 16,
//     marginTop: 24,
//     padding: 16,
//     alignItems: 'center',
//     justifyContent: 'center',
//     minHeight: 200,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 4,
//     marginHorizontal: 16,
//   },
//   postText: {
//     color: '#9ca3af',
//     fontWeight: '500',
//     fontSize: 16,
//     textAlign: 'center',
//   },
//   userName: {
//     fontWeight: '600',
//     fontSize: 16,
//     marginBottom: 8,
//   },
//   textInput: {
//     marginTop: 10,
//     padding: 10,
//     borderWidth: 1,
//     borderColor: '#d1d5db',
//     borderRadius: 10,
//     backgroundColor: '#f9fafb',
//   },
//   postActions: {
//     flexDirection: 'row',
//     justifyContent: 'flex-end',
//     gap: 16,
//     marginTop: 16,
//   },
//   cancelButton: {
//     paddingVertical: 8,
//     paddingHorizontal: 16,
//     borderRadius: 100,
//   },
//   postButton: {
//     paddingVertical: 8,
//     paddingHorizontal: 20,
//     backgroundColor: '#7C3AED',
//     borderRadius: 100,
//   },
//   // Create Post Card styles
//   userInfo: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 16,
//     backgroundColor: '#FFFFFF',
//     borderRadius: 16,
//     marginTop: 24,
//     padding: 16,
//     minHeight: 100,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 4,
//   },
//   avatar: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     backgroundColor: '#7C3AED',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 12,
//   },
//   avatarText: {
//     color: '#ffffff',
//     fontSize: 18,
//     fontWeight: '600',
//   },
//   userDetails: {
//     flex: 1,
//   },
//   userEmail: {
//     color: '#6b7280',
//     fontSize: 14,
//     marginTop: 2,
//   },
//   postTextInput: {
//     width: '100%', // take full width of container
//     minHeight: 100, // or increase to 120 if needed
//     padding: 16,
//     borderWidth: 1,
//     borderColor: '#d1d5db',
//     borderRadius: 10,
//     backgroundColor: '#f9fafb',
//     fontSize: 16,
//     marginBottom: 16,
//     textAlignVertical: 'top',
//   },

//   // Events styles - Updated to match screenshot
//   eventsContainer: {
//     padding: 20,
//   },
//   upcomingHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#1F2937',
//   },
//   calendarIcon: {
//     width: 32,
//     height: 32,
//     backgroundColor: '#F3F4F6',
//     borderRadius: 8,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   calendarIconText: {
//     fontSize: 16,
//   },
//   calendarCard: {
//     backgroundColor: '#ffffffff',
//     borderRadius: 16,
//     padding: 20,
//     marginBottom: 20,
//   },
//   calendarHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   calendarTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#1F2937',
//   },
//   navButton: {
//     width: 32,
//     height: 32,
//     backgroundColor: 'transparent',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   navButtonText: {
//     fontSize: 20,
//     color: '#6B7280',
//     fontWeight: '600',
//   },
//   weekHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 16,
//     paddingHorizontal: 8,
//   },
//   dayHeader: {
//     flex: 1,
//     textAlign: 'center',
//     fontSize: 12,
//     fontWeight: '500',
//     color: '#6B7280',
//     letterSpacing: 0.5,
//   },
//   datesRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingHorizontal: 8,
//   },
//   blueTodayCell: {
//     flex: 1,
//     height: 40,
//     backgroundColor: '#7C3AED',
//     borderRadius: 8,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   blueTodayText: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#FFFFFF',
//   },
//   grayDateCell: {
//     flex: 1,
//     height: 40,
//     backgroundColor: '#F3F4F6',
//     borderRadius: 8,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   grayDateText: {
//     fontSize: 14,
//     fontWeight: '500',
//     color: '#374151',
//   },
//   pinkDateCell: {
//     flex: 1,
//     height: 40,
//     backgroundColor: '#FCE7F3',
//     borderRadius: 8,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   pinkDateText: {
//     fontSize: 14,
//     fontWeight: '500',
//     color: '#374151',
//   },
//   lightGrayDateCell: {
//     flex: 1,
//     height: 40,
//     backgroundColor: '#F9FAFB',
//     borderRadius: 8,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   lightGrayDateText: {
//     fontSize: 14,
//     fontWeight: '500',
//     color: '#9CA3AF',
//   },
//   noDataCard: {
//     // backgroundColor: '#FFFFFF',
//     // borderRadius: 16,
//     // padding: 40,
//     // alignItems: 'center',
//     // justifyContent: 'center',
//     // borderWidth: 1,
//     // borderColor: '#F3F4F6',
//     backgroundColor: '#FFFFFF',
//     borderRadius: 16,
//     padding: 40,
//     alignItems: 'center',
//     justifyContent: 'center',
//     minHeight: 200,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   noDataText: {
//     color: '#9CA3AF',
//     fontSize: 16,
//     fontWeight: '500',
//   },
// });

// export default Update;

import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,  
} from 'react-native';
import CalendarPicker from 'react-native-calendar-picker';
import LinearGradient from 'react-native-linear-gradient';
import Calender from '../../assets/icons/Calender.svg';

const Update = () => {
  const [activeTab, setActiveTab] = useState('Posts');
  const [showPollCard, setShowPollCard] = useState(false);
  const [showPostCard, setShowPostCard] = useState(false);
  const [pollQuestion, setPollQuestion] = useState('');
  const [pollOptions, setPollOptions] = useState(['', '']);
  const [postContent, setPostContent] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false); // Toggle calendar visibility

  const cancelPoll = () => {
    setShowPollCard(false);
    setPollQuestion('');
    setPollOptions(['', '']);
  };

  const cancelPost = () => {
    setShowPostCard(false);
    setPostContent('');
  };

  const updateOption = (text, index) => {
    const newOptions = [...pollOptions];
    newOptions[index] = text;
    setPollOptions(newOptions);
  };

  const addPollOption = () => {
    setPollOptions([...pollOptions, '']);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'Posts' && styles.activeTab]}
          onPress={() => {
            setActiveTab('Posts');
            setShowPollCard(false);
            setShowPostCard(false);
            setShowCalendar(false);
          }}
        >
          <Text style={[styles.tabText, activeTab === 'Posts' && styles.activeText]}>
            Posts
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'Events' && styles.activeTab]}
          onPress={() => {
            setActiveTab('Events');
            setShowPollCard(false);
            setShowPostCard(false);
            setShowCalendar(false);
          }}
        >
          <Text style={[styles.tabText, activeTab === 'Events' && styles.activeText]}>
            Events
          </Text>
        </TouchableOpacity>
      </View>

      {/* Buttons for Posts Tab */}
      {activeTab === 'Posts' && (
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.createButton}
            onPress={() => {
              setShowPostCard(true);
              setShowPollCard(false);
            }}
          >
            <Text style={styles.createButtonText}>➕ Create Post</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.createButton}
            onPress={() => {
              setShowPollCard(true);
              setShowPostCard(false);
            }}
          >
            <Text style={styles.createButtonText}>📊 Create Poll</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Create Post Card */}
      {activeTab === 'Posts' && showPostCard && (
        <View style={styles.postCard}>
          <View style={styles.userInfo}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>P</Text>
            </View>
            <View style={styles.userDetails}>
              <Text style={styles.userName}>pratultiwari</Text>
              <Text style={styles.userEmail}>info@octavision.in</Text>
            </View>
          </View>

          <TextInput
            style={styles.postTextInput}
            placeholder="What's in your mind..."
            value={postContent}
            onChangeText={setPostContent}
            multiline
            textAlignVertical="top"
          />

          <View style={styles.postActions}>
            <TouchableOpacity onPress={cancelPost} style={styles.cancelButton}>
              <Text style={{ color: '#9ca3af' }}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.postButton}>
              <Text style={{ color: '#fff' }}>Post</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Poll Card */}
      {activeTab === 'Posts' && showPollCard && (
        <View style={styles.postCard}>
          <Text style={styles.userName}>Create Poll</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Your question."
            value={pollQuestion}
            onChangeText={setPollQuestion}
          />
          {pollOptions.map((option, index) => (
            <TextInput
              key={index}
              style={styles.textInput}
              placeholder={`Option ${index + 1}`}
              value={option}
              onChangeText={(text) => updateOption(text, index)}
            />
          ))}
          <View style={styles.postActions}>
            <TouchableOpacity onPress={cancelPoll} style={styles.cancelButton}>
              <Text style={{ color: '#9ca3af' }}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.postButton}>
              <Text style={{ color: '#fff' }}>Post</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Default Message in Posts Tab */}
      {activeTab === 'Posts' && !showPollCard && !showPostCard && (
        <View style={styles.postCard}>
          <Text style={styles.postText}>Create your first poll 📊</Text>
        </View>
      )}

      {/* Events Tab */}
      {activeTab === 'Events' && (
        <View style={styles.eventsContainer}>
          <View style={styles.upcomingHeader}>
            <Text style={styles.sectionTitle}>Upcoming Activity</Text>
            <TouchableOpacity onPress={() => setShowCalendar(!showCalendar)}>
              <Calender width={24} height={24} />
            </TouchableOpacity>
          </View>

          {/* Small Gradient Calendar */}
          <LinearGradient
            colors={['#DBE3FF', '#EBE8E3', 'rgba(255,153,216,0.2)', '#E1E7FF']}
            locations={[0, 0.33, 0.69, 1]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.smallCalendarWrapper}
          >
            <CalendarPicker
              startFromMonday={false}
              allowRangeSelection={false}
              todayBackgroundColor="#7C3AED"
              selectedDayColor="#7C3AED"
              selectedDayTextColor="#FFFFFF"
              todayTextStyle={{
                color: '#FFFFFF',
                fontWeight: '600',
              }}
              textStyle={{
                color: '#1F2937',
                fontSize: 14,
                fontWeight: '500',
              }}
              dayShape="square"
              minDate={new Date()}
              maxDate={new Date(2030, 11, 31)}
              initialDate={new Date()}
              selectedStartDate={selectedDate}
              onDateChange={(date) => setSelectedDate(date)}
              width={340}
              scaleFactor={375}
              headerWrapperStyle={styles.calendarHeader}
              monthTitleStyle={styles.calendarTitle}
              yearTitleStyle={styles.calendarTitle}
              previousTitle="‹"
              nextTitle="›"
              previousTitleStyle={styles.navButtonText}
              nextTitleStyle={styles.navButtonText}
              dayLabelsWrapper={styles.weekHeader}
              dayLabelStyle={styles.dayHeader}
              scrollable={true} // Make it scrollable
            />
          </LinearGradient>

          {/* Gradient Calendar Card */}
          {showCalendar && (
            <LinearGradient
              colors={['#DBE3FF', '#EBE8E3', 'rgba(255,153,216,0.2)', '#E1E7FF']}
              locations={[0, 0.33, 0.69, 1]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradientCard}
            >
              <LinearGradient
                colors={['rgba(241,241,241,0.2)', 'rgba(235,232,227,0.2)', 'rgba(213,224,242,0.2)']}
                locations={[0, 0.52, 0.9]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.innerGradient}
              >
                <CalendarPicker
                  startFromMonday={false}
                  allowRangeSelection={false}
                  todayBackgroundColor="#7C3AED"
                  selectedDayColor="#7C3AED"
                  selectedDayTextColor="#FFFFFF"
                  todayTextStyle={{
                    color: '#FFFFFF',
                    fontWeight: '600',
                  }}
                  textStyle={{
                    color: '#1F2937',
                    fontSize: 14,
                    fontWeight: '500',
                  }}
                  dayShape="square"
                  minDate={new Date()}
                  maxDate={new Date(2030, 11, 31)}
                  initialDate={new Date()}
                  selectedStartDate={selectedDate}
                  onDateChange={(date) => setSelectedDate(date)}
                  width={340}
                  scaleFactor={375}
                  headerWrapperStyle={styles.calendarHeader}
                  monthTitleStyle={styles.calendarTitle}
                  yearTitleStyle={styles.calendarTitle}
                  previousTitle="‹"
                  nextTitle="›"
                  previousTitleStyle={styles.navButtonText}
                  nextTitleStyle={styles.navButtonText}
                  dayLabelsWrapper={styles.weekHeader}
                  dayLabelStyle={styles.dayHeader}
                  scrollable={true} // Make it scrollable
                />
              </LinearGradient>
            </LinearGradient>
          )}

          {/* No Data Available */}
          <View style={styles.noDataCard}>
            <Text style={styles.noDataText}>No Data Available</Text>
          </View>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f5f7fb',
    flex: 1,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  tabButton: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#7C3AED',
  },
  tabText: {
    color: '#6b7280',
    fontWeight: '500',
  },
  activeText: {
    color: '#7C3AED',
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
    paddingHorizontal: 16,
  },
  createButton: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: '#fff',
    elevation: 2,
    alignSelf: 'flex-start',
  },
  createButtonText: {
    color: '#7C3AED',
    fontSize: 14,
    fontWeight: '500',
  },
  postCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginTop: 24,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
    marginHorizontal: 16,
  },
  postText: {
    color: '#9ca3af',
    fontWeight: '500',
    fontSize: 16,
    textAlign: 'center',
  },
  userName: {
    fontWeight: '600',
    fontSize: 16,
    marginBottom: 8,
  },
  textInput: {
    marginTop: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    backgroundColor: '#f9fafb',
    width: '100%',
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 16,
    marginTop: 16,
  },
  cancelButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 100,
  },
  postButton: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    backgroundColor: '#7C3AED',
    borderRadius: 100,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    width: '100%',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#7C3AED',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  userDetails: {
    flex: 1,
  },
  userEmail: {
    color: '#6b7280',
    fontSize: 14,
    marginTop: 2,
  },
  postTextInput: {
    width: '100%',
    minHeight: 100,
    padding: 16,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    backgroundColor: '#f9fafb',
    fontSize: 16,
    marginBottom: 16,
    textAlignVertical: 'top',
  },

  // Events Styles
  eventsContainer: {
    padding: 20,
  },
  upcomingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  smallCalendarWrapper: {
    borderRadius:16,
    padding: 8,
    marginBottom: 20,
    overflow: 'hidden',
  },
  gradientCard: {
    borderRadius: 16,
    padding: 2,
    marginBottom: 20,
    
  },
  innerGradient: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 20,
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  calendarTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  navButton: {
    width: 32,
    height: 32,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  navButtonText: {
    fontSize: 20,
    color: '#6B7280',
    fontWeight: '600',
  },
  weekHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingHorizontal: 8,
  },
  dayHeader: {
    flex: 1,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
    letterSpacing: 0.5,
  },
  noDataCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  noDataText: {
    color: '#9CA3AF',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default Update;