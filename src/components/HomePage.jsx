// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   StyleSheet,
//   TouchableOpacity,
//   Image,
//   FlatList,
//   SafeAreaView,
//   Dimensions,
//   Modal,
//   TextInput,
// } from 'react-native';

// const buttonList = [
//   'Expense',
//   'Holiday',
//   'Orders',
//   'Timesheet',
//   'Attend Req',
//   'Leave',
//   'Attendance',
//   'Visit',
//   'Issue',
//   'Shift Req',
//   'Payroll',
//   'Transaction',
//   'Payment',
//   'Quotation',
//   'Location',
// ];

// const HomePage = () => {
//   const [activeScreen, setActiveScreen] = useState('home'); // home | manager | notification | tasks
//   const [showTaskFilter, setShowTaskFilter] = useState(false);
//   const screenWidth = Dimensions.get('window').width;
//   const maxWidth = screenWidth > 420 ? 420 : screenWidth - 32;

//   const renderManagerView = () => (
//     <ScrollView contentContainerStyle={styles.scrollContent}>
//       {/* Header with back arrow */}
//       <View style={styles.managerHeader}>
//         <TouchableOpacity onPress={() => setActiveScreen('home')}>
//           <Text style={styles.backArrow}>← Manager View</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Cards Grid */}
//       <View style={styles.managerGrid}>
//         <View style={styles.managerCard}>
//           <Text style={[styles.managerCount, { color: '#16a34a' }]}>48</Text>
//           <Text style={styles.managerLabel}>Clock In</Text>
//         </View>

//         <View style={styles.managerCard}>
//           <Text style={[styles.managerCount, { color: '#db2777' }]}>10</Text>
//           <Text style={styles.managerLabel}>Clock Out</Text>
//         </View>

//         <View style={styles.managerCard}>
//           <Text style={[styles.managerCount, { color: '#ca8a04' }]}>7</Text>
//           <Text style={styles.managerLabel}>Not Clock in</Text>
//         </View>

//         <View style={styles.managerCard}>
//           <Text style={[styles.managerCount, { color: '#dc2626' }]}>10</Text>
//           <Text style={styles.managerLabel}>On Leave</Text>
//         </View>

//         <View style={styles.managerCard}>
//           <Text style={[styles.managerCount, { color: '#f472b6' }]}>13</Text>
//           <Text style={styles.managerLabel}>Approval</Text>
//         </View>

//         <View style={styles.managerCard}>
//           <Text style={[styles.managerCount, { color: '#2563eb' }]}>40</Text>
//           <Text style={styles.managerLabel}>Tasks</Text>
//         </View>
//       </View>

//       {/* Approval Requests Section */}
//       <View style={styles.approvalSection}>
//         <View style={styles.approvalHeader}>
//           <Text style={styles.approvalTitle}>Approval Requests</Text>
//           <TouchableOpacity>
//             <Text style={styles.viewAllText}>View All</Text>
//           </TouchableOpacity>
//         </View>

//         <View style={styles.approvalCard}>
//           <Text style={styles.noDataText}>No Workflow Requests Found!</Text>
//         </View>
//       </View>
//     </ScrollView>
//   );

//   const renderNotification = () => (
//     <View style={{ flex: 1, padding: 16, backgroundColor: '#F9FAFB' }}>
//       <View style={styles.taskHeader}>
//         <Text style={styles.title}>Notifications</Text>
//       </View>
//       <View style={styles.card}>
//         <Text style={{ color: '#9CA3AF', textAlign: 'center' }}>
//           No new notifications
//         </Text>
//       </View>
//     </View>
//   );

//   const renderTasks = () => (
//     <View style={{ flex: 1, padding: 16, backgroundColor: '#F9FAFB' }}>
//       <View style={[styles.taskHeader, { marginBottom: 12 }]}>
//         <View style={{ flexDirection: 'row', gap: 10 }}>
//           <TouchableOpacity style={styles.outlineButton}>
//             <Text>Today's Task</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.outlineButton}>
//             <Text>All Task</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.outlineButton}>
//             <Text>Created by Me</Text>
//           </TouchableOpacity>
//         </View>
//         <TouchableOpacity onPress={() => setShowTaskFilter(true)}>
//           <Text style={styles.viewAllText}>Filter Task</Text>
//         </TouchableOpacity>
//       </View>
//       <View style={styles.card}>
//         <Text style={{ color: '#9CA3AF', textAlign: 'center' }}>
//           No task found!
//         </Text>
//       </View>

//       {/* Filter Modal */}
//       <Modal visible={showTaskFilter} transparent animationType="slide">
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <TextInput placeholder="Project" style={styles.input} />
//             <TextInput placeholder="Priority" style={styles.input} />
//             <TextInput placeholder="Status" style={styles.input} />
//             <View
//               style={{ flexDirection: 'row', justifyContent: 'space-between' }}
//             >
//               <TouchableOpacity
//                 style={[styles.button, styles.notificationButton]}
//                 onPress={() => setShowTaskFilter(false)}
//               >
//                 <Text>Clear</Text>
//               </TouchableOpacity>
//               <TouchableOpacity
//                 style={[styles.button, styles.managerButton]}
//                 onPress={() => setShowTaskFilter(false)}
//               >
//                 <Text style={styles.buttonText}>Apply</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );

//   const renderHomeContent = () => (
//     <ScrollView
//       contentContainerStyle={styles.scrollContent}
//       showsVerticalScrollIndicator={false}
//     >
//       <View style={[styles.card, { maxWidth }]}>
//         <Text style={styles.title}>Good Morning!</Text>
//         <Text style={styles.subtitle}>Pratul Tiwari!</Text>
//         <Text style={styles.paragraph}>You haven't checked in today</Text>
//         <TouchableOpacity style={[styles.button, styles.purpleButton]}>
//           <Text style={styles.buttonText}>Check in</Text>
//         </TouchableOpacity>
//       </View>

//       <View style={styles.taskHeader}>
//         <Text style={styles.taskTitleBlue}>Your Task</Text>
//         <TouchableOpacity onPress={() => setActiveScreen('tasks')}>
//           <Text style={styles.viewAllText}>View All</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Horizontal scrolling task cards */}
//       <View style={{ width: '100%', height: 200, marginBottom: 20 }}>
//         <ScrollView
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={styles.taskScrollContainer}
//           style={{ flex: 1 }}
//         >
//           {/* Purple Task Card */}
//           <View style={[styles.taskCard, { backgroundColor: '#7C3AED' }]}>
//             <Text style={styles.taskCardTitle}>Website Design</Text>
//             <Text style={styles.taskCardSubtitle}>10 Task pending</Text>

//             <View style={styles.avatarContainer}>
//               <View style={[styles.avatar, { backgroundColor: '#F59E0B' }]}>
//                 <Text style={styles.avatarText}>👤</Text>
//               </View>
//               <View style={[styles.avatar, { backgroundColor: '#EF4444' }]}>
//                 <Text style={styles.avatarText}>👤</Text>
//               </View>
//               <View style={[styles.avatar, { backgroundColor: '#8B5CF6' }]}>
//                 <Text style={styles.avatarText}>👤</Text>
//               </View>
//               <View style={styles.avatarMore}>
//                 <Text style={styles.avatarMoreText}>2+</Text>
//               </View>
//             </View>

//             <View style={styles.progressContainer}>
//               <Text style={styles.progressLabel}>Progress</Text>
//               <Text style={styles.progressPercent}>60%</Text>
//             </View>
//             <View style={styles.progressBar}>
//               <View style={styles.progressFill} />
//             </View>
//           </View>

//           {/* Blue Cross-shaped Task Card */}
//           <View style={styles.crossCardContainer}>
//             {/* Main card body */}
//             <View
//               style={[
//                 styles.taskCard,
//                 { backgroundColor: '#3DD5FF', position: 'relative' },
//               ]}
//             >
//               <Text style={styles.taskCardTitle}>Mobile App</Text>
//               <Text style={styles.taskCardSubtitle}>8 Task pending</Text>

//               <View style={styles.avatarContainer}>
//                 <View style={[styles.avatar, { backgroundColor: '#10B981' }]}>
//                   <Text style={styles.avatarText}>👤</Text>
//                 </View>
//                 <View style={[styles.avatar, { backgroundColor: '#F59E0B' }]}>
//                   <Text style={styles.avatarText}>👤</Text>
//                 </View>
//                 <View style={[styles.avatar, { backgroundColor: '#EF4444' }]}>
//                   <Text style={styles.avatarText}>👤</Text>
//                 </View>
//                 <View style={styles.avatarMore}>
//                   <Text style={styles.avatarMoreText}>3+</Text>
//                 </View>
//               </View>

//               <View style={styles.progressContainer}>
//                 <Text style={styles.progressLabel}>Progress</Text>
//                 <Text style={styles.progressPercent}>75%</Text>
//               </View>
//               <View style={styles.progressBar}>
//                 <View style={[styles.progressFill, { width: '75%' }]} />
//               </View>
//             </View>

//             {/* Cross extensions */}
//             <View style={[styles.crossExtension, styles.crossTop]} />
//             <View style={[styles.crossExtension, styles.crossRight]} />
//             <View style={[styles.crossExtension, styles.crossBottom]} />
//             <View style={[styles.crossExtension, styles.crossLeft]} />
//           </View>
//         </ScrollView>
//       </View>

//       <View style={[styles.card, { maxWidth }]}>
//         <Text style={[styles.title, { marginBottom: 20, textAlign: 'left' }]}>
//           What would you like to do?
//         </Text>

//         <ScrollView
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={styles.scrollableGrid}
//         >
//           <View style={styles.buttonGrid}>
//             {buttonList.map((item, index) => (
//               <TouchableOpacity key={index} style={styles.gridActionCard}>
//                 <View style={styles.gridActionIcon}>
//                   <Text style={styles.iconText}>
//                     {item === 'Expense'
//                       ? '💰'
//                       : item === 'Holiday'
//                       ? '🏖️'
//                       : item === 'Orders'
//                       ? '📋'
//                       : item === 'Timesheet'
//                       ? '📊'
//                       : item === 'Attend Req'
//                       ? '✋'
//                       : item === 'Leave'
//                       ? '🏖️'
//                       : item === 'Attendance'
//                       ? '📅'
//                       : item === 'Visit'
//                       ? '🏢'
//                       : item === 'Issue'
//                       ? '⚠️'
//                       : item === 'Shift Req'
//                       ? '🔄'
//                       : item === 'Payroll'
//                       ? '💰'
//                       : item === 'Transaction'
//                       ? '💳'
//                       : item === 'Payment'
//                       ? '💰'
//                       : item === 'Quotation'
//                       ? '📝'
//                       : item === 'Location'
//                       ? '📍'
//                       : '📋'}
//                   </Text>
//                 </View>
//                 <Text style={styles.gridActionLabel}>{item}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>
//         </ScrollView>
//       </View>

//       {/* Attendance Details */}
//       <View style={[{ marginTop: 24, maxWidth }, styles.centerContainer]}>
//         <Text style={[styles.title, { textAlign: 'center', marginBottom: 16 }]}>
//           Attendance Details
//         </Text>
//         <View style={styles.attendanceCard}>
//           {/* Date Section */}
//           <View style={styles.dateSection}>
//             <Text style={styles.dateNumber}>
//               26<Text style={styles.dateSuffix}>th</Text>
//             </Text>
//             <Text style={styles.dayText}>Friday</Text>
//             <Text style={styles.monthText}>July 2025</Text>
//           </View>

//           {/* Week Status */}
//           <View style={styles.weekSection}>
//             <Text style={styles.weekTitle}>This week status</Text>
//             <View style={styles.weekDays}>
//               {['M', 'T', 'W', 'Th', 'F'].map((day, index) => (
//                 <View key={day} style={styles.dayContainer}>
//                   <Text style={styles.dayLabel}>{day}</Text>
//                   <View
//                     style={[
//                       styles.dayCircle,
//                       index === 2
//                         ? styles.absentDay
//                         : index === 4
//                         ? styles.todayDay
//                         : styles.presentDay,
//                     ]}
//                   >
//                     {index === 2 && <Text style={styles.dayCircleText}>A</Text>}
//                     {index !== 2 && index !== 4 && (
//                       <Text style={styles.checkMark}>✓</Text>
//                     )}
//                   </View>
//                 </View>
//               ))}
//             </View>
//           </View>
//         </View>

//         {/* Statistics */}
//         <View style={styles.statsCard}>
//           <View style={styles.statItem}>
//             <View style={styles.circularProgress}>
//               <Text style={styles.statNumber}>85</Text>
//             </View>
//             <Text style={styles.statLabel}>Attendance</Text>
//           </View>
//           <View style={styles.statItem}>
//             <View style={[styles.circularProgress, styles.leaveProgress]}>
//               <Text style={styles.statNumber}>
//                 03<Text style={styles.percentSign}>%</Text>
//               </Text>
//             </View>
//             <Text style={styles.statLabel}>Leave Taken</Text>
//           </View>
//           <View style={styles.statItem}>
//             <View style={[styles.circularProgress, styles.ongoingProgress]}>
//               <Text style={styles.statNumber}>
//                 23<Text style={styles.percentSign}>%</Text>
//               </Text>
//             </View>
//             <Text style={styles.statLabel}>Ongoing Days</Text>
//           </View>
//         </View>
//       </View>

//       {/* Leave Balance and Salary sections */}
//       {['Leave Balance', 'Salary Details'].map(title => (
//         <View
//           key={title}
//           style={[{ marginTop: 24, maxWidth }, styles.centerContainer]}
//         >
//           <Text
//             style={[
//               styles.title,
//               {
//                 textAlign: 'center',
//                 marginBottom: 16,
//                 fontSize: 24,
//                 fontWeight: 'bold',
//               },
//             ]}
//           >
//             {title}
//           </Text>
//           <View style={styles.bigCard}>
//             <Text style={{ color: '#6B7280', textAlign: 'left', fontSize: 16 }}>
//               No Data Available
//             </Text>
//           </View>
//         </View>
//       ))}
//     </ScrollView>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <View style={styles.headerButtons}>
//           <TouchableOpacity
//             onPress={() => setActiveScreen('manager')}
//             style={[styles.button, styles.purpleButton]}
//           >
//             <Text style={styles.buttonText}>Manager View</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             onPress={() => setActiveScreen('notification')}
//             style={[styles.button, styles.notificationButton]}
//           >
//             <Text style={{ fontWeight: '600' }}>Notification</Text>
//           </TouchableOpacity>
//         </View>
//       </View>

//       {/* Content Switch */}
//       {activeScreen === 'manager'
//         ? renderManagerView()
//         : activeScreen === 'notification'
//         ? renderNotification()
//         : activeScreen === 'tasks'
//         ? renderTasks()
//         : renderHomeContent()}
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#F9FAFB' },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 16,
//     backgroundColor: '#F3F4F6',
//     elevation: 3,
//   },
//   headerButtons: { flexDirection: 'row' },
//   button: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 6 },
//   purpleButton: { backgroundColor: '#7C3AED', marginRight: 12 },
//   notificationButton: { backgroundColor: '#D1D5DB' },
//   buttonText: { color: 'white', fontWeight: '600' },

//   scrollContent: {
//     padding: 16,
//     paddingBottom: 48,
//     alignItems: 'center',
//   },
//   card: {
//     backgroundColor: 'white',
//     borderRadius: 12,
//     padding: 20,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 5,
//     elevation: 3,
//     marginBottom: 20,
//     alignItems: 'center',
//     width: '100%',
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 8,
//     textAlign: 'center',
//   },
//   subtitle: { fontSize: 18, marginBottom: 12, textAlign: 'center' },
//   paragraph: {
//     fontSize: 16,
//     color: '#4B5563',
//     marginBottom: 20,
//     textAlign: 'center',
//   },

//   // Manager View Styles
//   managerHeader: {
//     width: '100%',
//     alignItems: 'flex-start',
//     marginBottom: 20,
//   },
//   backArrow: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#374151',
//   },
//   managerGrid: {
//     width: '100%',
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     gap: 12,
//     marginBottom: 24,
//   },
//   managerCard: {
//     backgroundColor: 'white',
//     borderRadius: 12,
//     padding: 16,
//     width: '48%',
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   managerCount: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     marginBottom: 8,
//   },
//   managerLabel: {
//     fontSize: 14,
//     color: '#374151',
//     textAlign: 'center',
//     fontWeight: '500',
//   },
//   approvalSection: {
//     width: '100%',
//   },
//   approvalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   approvalTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#374151',
//   },
//   approvalCard: {
//     backgroundColor: 'white',
//     borderRadius: 12,
//     padding: 40,
//     alignItems: 'center',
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

//   taskHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     width: '100%',
//     paddingHorizontal: 8,
//     marginTop: 16,
//     marginBottom: 12,
//   },
//   taskTitleBlue: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#000000',
//   },

//   // Task Card Styles
//   taskScrollContainer: {
//     paddingLeft: 16,
//     paddingRight: 32,
//   },
//   taskCard: {
//     borderRadius: 16,
//     padding: 16,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 5,
//     marginRight: 16,
//     width: 280,
//     height: 160,
//     overflow: 'hidden',
//   },

//   // Cross-shaped card styles
//   crossCardContainer: {
//     position: 'relative',
//     width: 280,
//     height: 160,
//     marginRight: 40,
//   },
//   crossExtension: {
//     backgroundColor: '#3DD5FF',
//     position: 'absolute',
//     borderRadius: 8,
//   },
//   crossTop: {
//     width: 40,
//     height: 30,
//     top: -15,
//     left: '50%',
//     marginLeft: -20,
//   },
//   crossRight: {
//     width: 30,
//     height: 40,
//     right: -15,
//     top: '50%',
//     marginTop: -20,
//   },
//   crossBottom: {
//     width: 40,
//     height: 30,
//     bottom: -15,
//     left: '50%',
//     marginLeft: -20,
//   },
//   crossLeft: {
//     width: 30,
//     height: 40,
//     left: -15,
//     top: '50%',
//     marginTop: -20,
//   },
//   taskCardTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: 'white',
//     marginBottom: 2,
//   },
//   taskCardSubtitle: {
//     fontSize: 12,
//     color: 'rgba(255, 255, 255, 0.8)',
//     marginBottom: 12,
//   },
//   avatarContainer: {
//     flexDirection: 'row',
//     marginBottom: 12,
//     alignItems: 'center',
//   },
//   avatar: {
//     width: 28,
//     height: 28,
//     borderRadius: 14,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: -6,
//     borderWidth: 2,
//     borderColor: 'white',
//   },
//   avatarText: {
//     fontSize: 14,
//   },
//   avatarMore: {
//     width: 28,
//     height: 28,
//     borderRadius: 14,
//     backgroundColor: 'rgba(255, 255, 255, 0.2)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 2,
//     borderColor: 'white',
//   },
//   avatarMoreText: {
//     color: 'white',
//     fontSize: 10,
//     fontWeight: 'bold',
//   },
//   progressContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 6,
//     width: '100%',
//   },
//   progressLabel: {
//     color: 'white',
//     fontSize: 12,
//   },
//   progressPercent: {
//     color: 'white',
//     fontSize: 12,
//     fontWeight: '600',
//   },
//   progressBar: {
//     height: 4,
//     backgroundColor: 'rgba(255, 255, 255, 0.3)',
//     borderRadius: 2,
//     overflow: 'hidden',
//     width: '100%',
//   },
//   progressFill: {
//     height: '100%',
//     width: '60%',
//     backgroundColor: '#FCD34D',
//     borderRadius: 2,
//   },

//   // What to do section
//   whatToDoSection: {
//     width: '100%',
//     marginBottom: 20,
//   },
//   whatToDoTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#1F2937',
//     marginBottom: 16,
//   },
//   actionGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     gap: 12,
//   },
//   actionCard: {
//     backgroundColor: 'white',
//     borderRadius: 16,
//     padding: 20,
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.08,
//     shadowRadius: 4,
//     elevation: 2,
//     width: '48%',
//     minHeight: 100,
//     justifyContent: 'center',
//   },
//   actionIcon: {
//     width: 48,
//     height: 48,
//     borderRadius: 24,
//     backgroundColor: '#F3F4F6',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 8,
//   },
//   actionEmoji: {
//     fontSize: 24,
//   },
//   actionLabel: {
//     fontSize: 14,
//     fontWeight: '500',
//     color: '#6B7280',
//     textAlign: 'center',
//   },

//   // Scrollable grid styles
//   scrollableGrid: {
//     paddingRight: 20,
//   },
//   buttonGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     width: 400, // Increased width to show more buttons
//     justifyContent: 'flex-start',
//   },
//   gridActionCard: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 16,
//     padding: 16,
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.08,
//     shadowRadius: 4,
//     elevation: 2,
//     width: 120,
//     height: 100,
//     margin: 6,
//     justifyContent: 'center',
//   },
//   gridActionIcon: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     backgroundColor: '#F3F4F6',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 8,
//   },
//   iconText: {
//     fontSize: 18,
//   },
//   gridActionLabel: {
//     fontSize: 12,
//     fontWeight: '500',
//     color: '#374151',
//     textAlign: 'center',
//     flexWrap: 'wrap',
//   },

//   // Center container for sections
//   centerContainer: {
//     alignItems: 'center',
//     alignSelf: 'center',
//   },

//   // Big card for Leave Balance and Salary Details
//   bigCard: {
//     backgroundColor: 'white',
//     borderRadius: 16,
//     padding: 40,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 5,
//     marginBottom: 20,
//     width: '100%',
//     minHeight: 180,
//     justifyContent: 'center',
//     alignItems: 'flex-start',
//   },
//   viewAllText: { color: '#7C3AED', fontWeight: '600' },
//   taskImage: { width: 128, height: 128, marginBottom: 16, alignSelf: 'center' },

//   buttonsRow: {
//     flexDirection: 'row',
//     paddingRight: 8,
//     justifyContent: 'center',
//     width: '100%',
//   },
//   outlineButton: {
//     borderWidth: 1,
//     borderColor: '#9CA3AF',
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 8,
//     marginRight: 8,
//   },
//   listItem: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingVertical: 6,
//     width: '100%',
//   },
//   listLabel: { fontWeight: '600' },
//   grid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'center',
//     gap: 16,
//     width: '100%',
//   },
//   count: { fontSize: 24, fontWeight: 'bold' },

//   // Attendance styles
//   attendanceCard: {
//     backgroundColor: 'white',
//     borderRadius: 16,
//     padding: 20,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 5,
//     elevation: 3,
//     marginBottom: 16,
//     width: '100%',
//   },
//   dateSection: {
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   dateNumber: {
//     fontSize: 48,
//     fontWeight: 'bold',
//     color: '#7C3AED',
//   },
//   dateSuffix: {
//     fontSize: 16,
//     fontWeight: 'normal',
//   },
//   dayText: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#374151',
//   },
//   monthText: {
//     fontSize: 14,
//     color: '#6B7280',
//   },
//   weekSection: {
//     alignItems: 'center',
//   },
//   weekTitle: {
//     fontSize: 16,
//     fontWeight: '600',
//     marginBottom: 12,
//     color: '#374151',
//   },
//   weekDays: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     gap: 16,
//   },
//   dayContainer: {
//     alignItems: 'center',
//   },
//   dayLabel: {
//     fontSize: 14,
//     color: '#6B7280',
//     marginBottom: 8,
//   },
//   dayCircle: {
//     width: 36,
//     height: 36,
//     borderRadius: 18,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   presentDay: {
//     backgroundColor: '#7C3AED',
//   },
//   absentDay: {
//     backgroundColor: '#DC2626',
//   },
//   todayDay: {
//     backgroundColor: 'transparent',
//     borderWidth: 2,
//     borderColor: '#7C3AED',
//   },
//   dayCircleText: {
//     color: 'white',
//     fontWeight: 'bold',
//     fontSize: 16,
//   },
//   checkMark: {
//     color: 'white',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   statsCard: {
//     backgroundColor: 'white',
//     borderRadius: 16,
//     padding: 20,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 5,
//     elevation: 3,
//     marginBottom: 20,
//     width: '100%',
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//   },
//   statItem: {
//     alignItems: 'center',
//   },
//   circularProgress: {
//     width: 70,
//     height: 70,
//     borderRadius: 35,
//     backgroundColor: '#EDE9FE',
//     borderWidth: 6,
//     borderColor: '#7C3AED',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 8,
//   },
//   leaveProgress: {
//     borderColor: '#06B6D4',
//     backgroundColor: '#E0F7FA',
//   },
//   ongoingProgress: {
//     borderColor: '#8B5CF6',
//     backgroundColor: '#F3E8FF',
//   },
//   statNumber: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#7C3AED',
//   },
//   percentSign: {
//     fontSize: 12,
//     fontWeight: 'normal',
//   },
//   statLabel: {
//     fontSize: 12,
//     color: '#6B7280',
//     textAlign: 'center',
//   },

//   // Modal styles
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.3)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 24,
//   },
//   modalContent: {
//     backgroundColor: 'white',
//     borderRadius: 16,
//     padding: 20,
//     gap: 12,
//     width: '100%',
//     maxWidth: 400,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#D1D5DB',
//     borderRadius: 8,
//     paddingHorizontal: 12,
//     paddingVertical: 8,
//     textAlign: 'center',
//   },
// });

// export default HomePage;

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  SafeAreaView,
  Dimensions,
  Modal,
  TextInput,
} from 'react-native';

const buttonList = [
  'Expense',
  'Holiday',
  'Orders',
  'Timesheet',
  'Attend Req',
  'Leave',
  'Attendance',
  'Visit',
  'Issue',
  'Shift Req',
  'Payroll',
  'Transaction',
  'Payment',
  'Quotation',
  'Location',
];

const HomePage = () => {
  const [activeScreen, setActiveScreen] = useState('home'); // home | manager | notification | tasks
  const [showTaskFilter, setShowTaskFilter] = useState(false);
  const screenWidth = Dimensions.get('window').width;
  const maxWidth = screenWidth > 420 ? 420 : screenWidth - 32;

  const renderManagerView = () => (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      {/* Header with back arrow */}
      <View style={styles.managerHeader}>
        <TouchableOpacity onPress={() => setActiveScreen('home')}>
          <Text style={styles.backArrow}>← Manager View</Text>
        </TouchableOpacity>
      </View>

      {/* Cards Grid */}
      <View style={styles.managerGrid}>
        <View style={styles.managerCard}>
          <Text style={[styles.managerCount, { color: '#16a34a' }]}>48</Text>
          <Text style={styles.managerLabel}>Clock In</Text>
        </View>

        <View style={styles.managerCard}>
          <Text style={[styles.managerCount, { color: '#db2777' }]}>10</Text>
          <Text style={styles.managerLabel}>Clock Out</Text>
        </View>

        <View style={styles.managerCard}>
          <Text style={[styles.managerCount, { color: '#ca8a04' }]}>7</Text>
          <Text style={styles.managerLabel}>Not Clock in</Text>
        </View>

        <View style={styles.managerCard}>
          <Text style={[styles.managerCount, { color: '#dc2626' }]}>10</Text>
          <Text style={styles.managerLabel}>On Leave</Text>
        </View>

        <View style={styles.managerCard}>
          <Text style={[styles.managerCount, { color: '#f472b6' }]}>13</Text>
          <Text style={styles.managerLabel}>Approval</Text>
        </View>

        <View style={styles.managerCard}>
          <Text style={[styles.managerCount, { color: '#2563eb' }]}>40</Text>
          <Text style={styles.managerLabel}>Tasks</Text>
        </View>
      </View>

      {/* Approval Requests Section */}
      <View style={styles.approvalSection}>
        <View style={styles.approvalHeader}>
          <Text style={styles.approvalTitle}>Approval Requests</Text>
          <TouchableOpacity>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.approvalCard}>
          <Text style={styles.noDataText}>No Workflow Requests Found!</Text>
        </View>
      </View>
    </ScrollView>
  );

  const renderNotification = () => (
    <View style={{ flex: 1, padding: 16, backgroundColor: '#F9FAFB' }}>
      <View style={styles.taskHeader}>
        <Text style={styles.title}>Notifications</Text>
      </View>
      <View style={styles.card}>
        <Text style={{ color: '#9CA3AF', textAlign: 'center' }}>
          No new notifications
        </Text>
      </View>
    </View>
  );

  const renderTasks = () => (
    <View style={{ flex: 1, padding: 16, backgroundColor: '#F9FAFB' }}>
      <View style={[styles.taskHeader, { marginBottom: 12 }]}>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <TouchableOpacity style={styles.outlineButton}>
            <Text style={styles.poppinsText}>Today's Task</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.outlineButton}>
            <Text style={styles.poppinsText}>All Task</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.outlineButton}>
            <Text style={styles.poppinsText}>Created by Me</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={() => setShowTaskFilter(true)}>
          <Text style={styles.viewAllText}>Filter Task</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.card}>
        <Text style={{ color: '#9CA3AF', textAlign: 'center' }}>
          No task found!
        </Text>
      </View>

      {/* Filter Modal */}
      <Modal visible={showTaskFilter} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TextInput placeholder="Project" style={styles.input} />
            <TextInput placeholder="Priority" style={styles.input} />
            <TextInput placeholder="Status" style={styles.input} />
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}
            >
              <TouchableOpacity
                style={[styles.button, styles.notificationButton]}
                onPress={() => setShowTaskFilter(false)}
              >
                <Text style={styles.poppinsText}>Clear</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.managerButton]}
                onPress={() => setShowTaskFilter(false)}
              >
                <Text style={styles.buttonText}>Apply</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );

  const renderHomeContent = () => (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Updated Greeting Card */}
      <View style={[styles.greetingCard, { maxWidth }]}>
        <View style={styles.greetingContent}>
          <View style={styles.greetingTextContainer}>
            <Text style={styles.greetingTitle}>Hello, Pratul</Text>
            <Text style={styles.greetingSubtitle}>Have a Nice day!</Text>
            <Text style={styles.greetingDescription}>
              You haven't checked in today.
            </Text>
            <TouchableOpacity style={styles.checkInButton}>
              <Text style={styles.checkInButtonText}>Check In</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.profileImageContainer}>
            <View style={styles.profileImage}>
              <Text style={styles.profileEmoji}>👤</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.taskHeader}>
        <Text style={styles.taskTitleBlue}>Your Task</Text>
        <TouchableOpacity onPress={() => setActiveScreen('tasks')}>
          <Text style={styles.viewAllText}>View All</Text>
        </TouchableOpacity>
      </View>

      {/* Horizontal scrolling task cards */}
      <View style={{ width: '100%', height: 200, marginBottom: 20 }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.taskScrollContainer}
          style={{ flex: 1 }}
        >
          {/* Purple Task Card */}
          <View style={[styles.taskCard, { backgroundColor: '#7C3AED' }]}>
            <Text style={styles.taskCardTitle}>Website Design</Text>
            <Text style={styles.taskCardSubtitle}>10 Task pending</Text>

            <View style={styles.avatarContainer}>
              <View style={[styles.avatar, { backgroundColor: '#F59E0B' }]}>
                <Text style={styles.avatarText}>👤</Text>
              </View>
              <View style={[styles.avatar, { backgroundColor: '#EF4444' }]}>
                <Text style={styles.avatarText}>👤</Text>
              </View>
              <View style={[styles.avatar, { backgroundColor: '#8B5CF6' }]}>
                <Text style={styles.avatarText}>👤</Text>
              </View>
              <View style={styles.avatarMore}>
                <Text style={styles.avatarMoreText}>2+</Text>
              </View>
            </View>

            <View style={styles.progressContainer}>
              <Text style={styles.progressLabel}>Progress</Text>
              <Text style={styles.progressPercent}>60%</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={styles.progressFill} />
            </View>
          </View>

          {/* Blue Cross-shaped Task Card */}
          <View style={styles.crossCardContainer}>
            {/* Main card body */}
            <View
              style={[
                styles.taskCard,
                { backgroundColor: '#3DD5FF', position: 'relative' },
              ]}
            >
              <Text style={styles.taskCardTitle}>Mobile App</Text>
              <Text style={styles.taskCardSubtitle}>8 Task pending</Text>

              <View style={styles.avatarContainer}>
                <View style={[styles.avatar, { backgroundColor: '#10B981' }]}>
                  <Text style={styles.avatarText}>👤</Text>
                </View>
                <View style={[styles.avatar, { backgroundColor: '#F59E0B' }]}>
                  <Text style={styles.avatarText}>👤</Text>
                </View>
                <View style={[styles.avatar, { backgroundColor: '#EF4444' }]}>
                  <Text style={styles.avatarText}>👤</Text>
                </View>
                <View style={styles.avatarMore}>
                  <Text style={styles.avatarMoreText}>3+</Text>
                </View>
              </View>

              <View style={styles.progressContainer}>
                <Text style={styles.progressLabel}>Progress</Text>
                <Text style={styles.progressPercent}>75%</Text>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: '75%' }]} />
              </View>
            </View>

            {/* Cross extensions */}
            <View style={[styles.crossExtension, styles.crossTop]} />
            <View style={[styles.crossExtension, styles.crossRight]} />
            <View style={[styles.crossExtension, styles.crossBottom]} />
            <View style={[styles.crossExtension, styles.crossLeft]} />
          </View>
        </ScrollView>
      </View>

      <View style={[styles.card, { maxWidth }]}>
        <Text style={[styles.title, { marginBottom: 20, textAlign: 'left' }]}>
          What would you like to do?
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollableGrid}
        >
          <View style={styles.buttonGrid}>
            {buttonList.map((item, index) => (
              <TouchableOpacity key={index} style={styles.gridActionCard}>
                <View style={styles.gridActionIcon}>
                  <Text style={styles.iconText}>
                    {item === 'Expense'
                      ? '💰'
                      : item === 'Holiday'
                      ? '🏖️'
                      : item === 'Orders'
                      ? '📋'
                      : item === 'Timesheet'
                      ? '📊'
                      : item === 'Attend Req'
                      ? '✋'
                      : item === 'Leave'
                      ? '🏖️'
                      : item === 'Attendance'
                      ? '📅'
                      : item === 'Visit'
                      ? '🏢'
                      : item === 'Issue'
                      ? '⚠️'
                      : item === 'Shift Req'
                      ? '🔄'
                      : item === 'Payroll'
                      ? '💰'
                      : item === 'Transaction'
                      ? '💳'
                      : item === 'Payment'
                      ? '💰'
                      : item === 'Quotation'
                      ? '📝'
                      : item === 'Location'
                      ? '📍'
                      : '📋'}
                  </Text>
                </View>
                <Text style={styles.gridActionLabel}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Attendance Details */}
      <View style={[{ marginTop: 24, maxWidth }, styles.centerContainer]}>
        <Text style={[styles.title, { textAlign: 'center', marginBottom: 16 }]}>
          Attendance Details
        </Text>
        <View style={styles.attendanceCard}>
          {/* Date Section */}
          <View style={styles.dateSection}>
            <Text style={styles.dateNumber}>
              26<Text style={styles.dateSuffix}>th</Text>
            </Text>
            <Text style={styles.dayText}>Friday</Text>
            <Text style={styles.monthText}>July 2025</Text>
          </View>

          {/* Week Status */}
          <View style={styles.weekSection}>
            <Text style={styles.weekTitle}>This week status</Text>
            <View style={styles.weekDays}>
              {['M', 'T', 'W', 'Th', 'F'].map((day, index) => (
                <View key={day} style={styles.dayContainer}>
                  <Text style={styles.dayLabel}>{day}</Text>
                  <View
                    style={[
                      styles.dayCircle,
                      index === 2
                        ? styles.absentDay
                        : index === 4
                        ? styles.todayDay
                        : styles.presentDay,
                    ]}
                  >
                    {index === 2 && <Text style={styles.dayCircleText}>A</Text>}
                    {index !== 2 && index !== 4 && (
                      <Text style={styles.checkMark}>✓</Text>
                    )}
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Statistics */}
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <View style={styles.circularProgress}>
              <Text style={styles.statNumber}>85</Text>
            </View>
            <Text style={styles.statLabel}>Attendance</Text>
          </View>
          <View style={styles.statItem}>
            <View style={[styles.circularProgress, styles.leaveProgress]}>
              <Text style={styles.statNumber}>
                03<Text style={styles.percentSign}>%</Text>
              </Text>
            </View>
            <Text style={styles.statLabel}>Leave Taken</Text>
          </View>
          <View style={styles.statItem}>
            <View style={[styles.circularProgress, styles.ongoingProgress]}>
              <Text style={styles.statNumber}>
                23<Text style={styles.percentSign}>%</Text>
              </Text>
            </View>
            <Text style={styles.statLabel}>Ongoing Days</Text>
          </View>
        </View>
      </View>

      {/* Leave Balance and Salary sections */}
      {['Leave Balance', 'Salary Details'].map(title => (
        <View
          key={title}
          style={[{ marginTop: 24, maxWidth }, styles.centerContainer]}
        >
          <Text
            style={[
              styles.title,
              {
                textAlign: 'center',
                marginBottom: 16,
                fontSize: 24,
                fontWeight: 'bold',
              },
            ]}
          >
            {title}
          </Text>
          <View style={styles.bigCard}>
            <Text
              style={{
                color: '#6B7280',
                textAlign: 'left',
                fontSize: 16,
                fontFamily: 'Poppins',
              }}
            >
              No Data Available
            </Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerButtons}>
          <TouchableOpacity
            onPress={() => setActiveScreen('manager')}
            style={[styles.button, styles.purpleButton]}
          >
            <Text style={styles.buttonText}>Manager View</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveScreen('notification')}
            style={[styles.button, styles.notificationButton]}
          >
            <Text style={{ fontWeight: '600', fontFamily: 'Poppins' }}>
              Notification
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content Switch */}
      {activeScreen === 'manager'
        ? renderManagerView()
        : activeScreen === 'notification'
        ? renderNotification()
        : activeScreen === 'tasks'
        ? renderTasks()
        : renderHomeContent()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F3F4F6',
    elevation: 3,
  },
  headerButtons: { flexDirection: 'row' },
  button: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 6 },
  purpleButton: { backgroundColor: '#7C3AED', marginRight: 12 },
  notificationButton: { backgroundColor: '#D1D5DB' },
  buttonText: { color: 'white', fontWeight: '600', fontFamily: 'Poppins' },
  poppinsText: { fontFamily: 'Poppins' },

  scrollContent: {
    padding: 16,
    paddingBottom: 48,
    alignItems: 'center',
  },

  // Updated Greeting Card Styles
  greetingCard: {
    width: 346,
    height: 162,
    backgroundColor: 'white',
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    marginBottom: 20,
    overflow: 'hidden',
  },
  greetingContent: {
    flexDirection: 'row',
    flex: 1,
    padding: 16,
  },
  greetingTextContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  greetingTitle: {
    width: 130,
    height: 33,
    fontFamily: 'Poppins',
    fontWeight: '400',
    fontSize: 20,
    lineHeight: 33,
    color: '#000000',
    marginBottom: 4,
  },
  greetingSubtitle: {
    fontFamily: 'Poppins',
    fontWeight: '400',
    fontSize: 11,
    lineHeight: 11,
    color: '#EE0066',
    marginBottom: 20,
  },
  greetingDescription: {
    width: 195,
    height: 20,
    fontFamily: 'Poppins',
    fontWeight: '400',
    fontSize: 13,
    lineHeight: 13,
    color: '#3C3C3C',
    marginBottom: 16,
  },
  checkInButton: {
    backgroundColor: '#7C3AED',
    borderRadius: 20,
    paddingHorizontal: 24,
    paddingVertical: 8,
    alignSelf: 'flex-start',
  },
  checkInButtonText: {
    color: 'white',
    fontFamily: 'Poppins',
    fontWeight: '600',
    fontSize: 14,
  },
  profileImageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 16,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileEmoji: {
    fontSize: 24,
  },

  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    marginBottom: 20,
    alignItems: 'center',
    width: '100%',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
    fontFamily: 'Poppins',
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 12,
    textAlign: 'center',
    fontFamily: 'Poppins',
  },
  paragraph: {
    fontSize: 16,
    color: '#4B5563',
    marginBottom: 20,
    textAlign: 'center',
    fontFamily: 'Poppins',
  },

  // Manager View Styles
  managerHeader: {
    width: '100%',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  backArrow: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    fontFamily: 'Poppins',
  },
  managerGrid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 24,
  },
  managerCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    width: '48%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  managerCount: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    fontFamily: 'Poppins',
  },
  managerLabel: {
    fontSize: 14,
    color: '#374151',
    textAlign: 'center',
    fontWeight: '500',
    fontFamily: 'Poppins',
  },
  approvalSection: {
    width: '100%',
  },
  approvalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  approvalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    fontFamily: 'Poppins',
  },
  approvalCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 40,
    alignItems: 'center',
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
    fontFamily: 'Poppins',
  },

  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 8,
    marginTop: 16,
    marginBottom: 12,
  },
  taskTitleBlue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    fontFamily: 'Poppins',
  },

  // Task Card Styles
  taskScrollContainer: {
    paddingLeft: 16,
    paddingRight: 32,
  },
  taskCard: {
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginRight: 16,
    width: 280,
    height: 160,
    overflow: 'hidden',
  },

  // Cross-shaped card styles
  crossCardContainer: {
    position: 'relative',
    width: 280,
    height: 160,
    marginRight: 40,
  },
  crossExtension: {
    backgroundColor: '#3DD5FF',
    position: 'absolute',
    borderRadius: 8,
  },
  crossTop: {
    width: 40,
    height: 30,
    top: -15,
    left: '50%',
    marginLeft: -20,
  },
  crossRight: {
    width: 30,
    height: 40,
    right: -15,
    top: '50%',
    marginTop: -20,
  },
  crossBottom: {
    width: 40,
    height: 30,
    bottom: -15,
    left: '50%',
    marginLeft: -20,
  },
  crossLeft: {
    width: 30,
    height: 40,
    left: -15,
    top: '50%',
    marginTop: -20,
  },
  taskCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 2,
    fontFamily: 'Poppins',
  },
  taskCardSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 12,
    fontFamily: 'Poppins',
  },
  avatarContainer: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'center',
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: -6,
    borderWidth: 2,
    borderColor: 'white',
  },
  avatarText: {
    fontSize: 14,
  },
  avatarMore: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  avatarMoreText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
    fontFamily: 'Poppins',
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
    width: '100%',
  },
  progressLabel: {
    color: 'white',
    fontSize: 12,
    fontFamily: 'Poppins',
  },
  progressPercent: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'Poppins',
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    overflow: 'hidden',
    width: '100%',
  },
  progressFill: {
    height: '100%',
    width: '60%',
    backgroundColor: '#FCD34D',
    borderRadius: 2,
  },

  // What to do section
  whatToDoSection: {
    width: '100%',
    marginBottom: 20,
  },
  whatToDoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 16,
    fontFamily: 'Poppins',
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  actionCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    width: '48%',
    minHeight: 100,
    justifyContent: 'center',
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionEmoji: {
    fontSize: 24,
  },
  actionLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
    textAlign: 'center',
    fontFamily: 'Poppins',
  },

  // Scrollable grid styles
  scrollableGrid: {
    paddingRight: 20,
  },
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 400, // Increased width to show more buttons
    justifyContent: 'flex-start',
  },
  gridActionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    width: 120,
    height: 100,
    margin: 6,
    justifyContent: 'center',
  },
  gridActionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconText: {
    fontSize: 18,
  },
  gridActionLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#374151',
    textAlign: 'center',
    flexWrap: 'wrap',
    fontFamily: 'Poppins',
  },

  // Center container for sections
  centerContainer: {
    alignItems: 'center',
    alignSelf: 'center',
  },

  // Big card for Leave Balance and Salary Details
  bigCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 20,
    width: '100%',
    minHeight: 180,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  viewAllText: {
    color: '#7C3AED',
    fontWeight: '600',
    fontFamily: 'Poppins',
  },
  taskImage: { width: 128, height: 128, marginBottom: 16, alignSelf: 'center' },

  buttonsRow: {
    flexDirection: 'row',
    paddingRight: 8,
    justifyContent: 'center',
    width: '100%',
  },
  outlineButton: {
    borderWidth: 1,
    borderColor: '#9CA3AF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 8,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    width: '100%',
  },
  listLabel: {
    fontWeight: '600',
    fontFamily: 'Poppins',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
    width: '100%',
  },
  count: {
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: 'Poppins',
  },

  // Attendance styles
  attendanceCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    marginBottom: 16,
    width: '100%',
  },
  dateSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  dateNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#7C3AED',
    fontFamily: 'Poppins',
  },
  dateSuffix: {
    fontSize: 16,
    fontWeight: 'normal',
    fontFamily: 'Poppins',
  },
  dayText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    fontFamily: 'Poppins',
  },
  monthText: {
    fontSize: 14,
    color: '#6B7280',
    fontFamily: 'Poppins',
  },
  weekSection: {
    alignItems: 'center',
  },
  weekTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#374151',
    fontFamily: 'Poppins',
  },
  weekDays: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  dayContainer: {
    alignItems: 'center',
  },
  dayLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
    fontFamily: 'Poppins',
  },
  dayCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  presentDay: {
    backgroundColor: '#7C3AED',
  },
  absentDay: {
    backgroundColor: '#DC2626',
  },
  todayDay: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#7C3AED',
  },
  dayCircleText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    fontFamily: 'Poppins',
  },
  checkMark: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  statsCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    marginBottom: 20,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  circularProgress: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#EDE9FE',
    borderWidth: 6,
    borderColor: '#7C3AED',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  leaveProgress: {
    borderColor: '#06B6D4',
    backgroundColor: '#E0F7FA',
  },
  ongoingProgress: {
    borderColor: '#8B5CF6',
    backgroundColor: '#F3E8FF',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#7C3AED',
    fontFamily: 'Poppins',
  },
  percentSign: {
    fontSize: 12,
    fontWeight: 'normal',
    fontFamily: 'Poppins',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    fontFamily: 'Poppins',
  },

  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    gap: 12,
    width: '100%',
    maxWidth: 400,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    textAlign: 'center',
    fontFamily: 'Poppins',
  },
});

export default HomePage;
