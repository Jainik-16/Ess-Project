// // // import React, { useState } from 'react';
// // // import {
// // //   View,
// // //   Text,
// // //   ScrollView,
// // //   StyleSheet,
// // //   TouchableOpacity,
// // //   Image,
// // //   FlatList,
// // //   SafeAreaView,
// // //   Dimensions,
// // //   Modal,
// // //   TextInput,
// // // } from 'react-native';

// // // const buttonList = [
// // //   'Expense',
// // //   'Holiday',
// // //   'Orders',
// // //   'Timesheet',
// // //   'Attend Req',
// // //   'Leave',
// // //   'Attendance',
// // //   'Visit',
// // //   'Issue',
// // //   'Shift Req',
// // //   'Payroll',
// // //   'Transaction',
// // //   'Payment',
// // //   'Quotation',
// // // ];

// // // const HomePage = () => {
// // //   const [activeScreen, setActiveScreen] = useState('home'); // home | manager | notification | tasks
// // //   const [showTaskFilter, setShowTaskFilter] = useState(false);
// // //   const screenWidth = Dimensions.get('window').width;
// // //   const maxWidth = screenWidth > 420 ? 420 : screenWidth - 32;

// // //   const renderManagerView = () => (
// // //     <ScrollView contentContainerStyle={styles.scrollContent}>
// // //       <Text style={styles.title}>Manager View</Text>
// // //       <View style={styles.grid}>
// // //         {[
// // //           { label: 'Clock In', count: 48, color: '#16a34a' },
// // //           { label: 'Clock Out', count: 10, color: '#db2777' },
// // //           { label: 'Not Clock in', count: 7, color: '#ca8a04' },
// // //           { label: 'On Leave', count: 10, color: '#dc2626' },
// // //           { label: 'Approval', count: 13, color: '#f472b6' },
// // //           { label: 'Tasks', count: 40, color: '#2563eb' },
// // //         ].map((item, index) => (
// // //           <View key={index} style={styles.card}>
// // //             <Text style={[styles.count, { color: item.color }]}>
// // //               {item.count}
// // //             </Text>
// // //             <Text>{item.label}</Text>
// // //           </View>
// // //         ))}
// // //       </View>
// // //       <View style={styles.card}>
// // //         <View style={styles.taskHeader}>
// // //           <Text style={styles.taskTitle}>Approval Requests</Text>
// // //           <TouchableOpacity>
// // //             <Text style={styles.viewAllText}>View All ➔</Text>
// // //           </TouchableOpacity>
// // //         </View>
// // //         <Text style={{ color: '#9ca3af', textAlign: 'center' }}>
// // //           No Workflow Requests Found!
// // //         </Text>
// // //       </View>
// // //     </ScrollView>
// // //   );

// // //   const renderNotification = () => (
// // //     <View style={{ flex: 1, padding: 16, backgroundColor: '#F9FAFB' }}>
// // //       <View style={styles.taskHeader}>
// // //         <Text style={styles.title}>Notifications</Text>
// // //       </View>
// // //       <View style={styles.card}>
// // //         <Text style={{ color: '#9CA3AF', textAlign: 'center' }}>
// // //           No new notifications
// // //         </Text>
// // //       </View>
// // //     </View>
// // //   );

// // //   const renderTasks = () => (
// // //     <View style={{ flex: 1, padding: 16, backgroundColor: '#F9FAFB' }}>
// // //       <View style={[styles.taskHeader, { marginBottom: 12 }]}>
// // //         <View style={{ flexDirection: 'row', gap: 10 }}>
// // //           <TouchableOpacity style={styles.outlineButton}>
// // //             <Text>Today's Task</Text>
// // //           </TouchableOpacity>
// // //           <TouchableOpacity style={styles.outlineButton}>
// // //             <Text>All Task</Text>
// // //           </TouchableOpacity>
// // //           <TouchableOpacity style={styles.outlineButton}>
// // //             <Text>Created by Me</Text>
// // //           </TouchableOpacity>
// // //         </View>
// // //         <TouchableOpacity onPress={() => setShowTaskFilter(true)}>
// // //           <Text style={styles.viewAllText}>Filter Task</Text>
// // //         </TouchableOpacity>
// // //       </View>
// // //       <View style={styles.card}>
// // //         <Text style={{ color: '#9CA3AF', textAlign: 'center' }}>
// // //           No task found!
// // //         </Text>
// // //       </View>

// // //       {/* Filter Modal */}
// // //       <Modal visible={showTaskFilter} transparent animationType="slide">
// // //         <View style={styles.modalOverlay}>
// // //           <View style={styles.modalContent}>
// // //             <TextInput placeholder="Project" style={styles.input} />
// // //             <TextInput placeholder="Priority" style={styles.input} />
// // //             <TextInput placeholder="Status" style={styles.input} />
// // //             <View
// // //               style={{ flexDirection: 'row', justifyContent: 'space-between' }}
// // //             >
// // //               <TouchableOpacity
// // //                 style={[styles.button, styles.notificationButton]}
// // //                 onPress={() => setShowTaskFilter(false)}
// // //               >
// // //                 <Text>Clear</Text>
// // //               </TouchableOpacity>
// // //               <TouchableOpacity
// // //                 style={[styles.button, styles.managerButton]}
// // //                 onPress={() => setShowTaskFilter(false)}
// // //               >
// // //                 <Text style={styles.buttonText}>Apply</Text>
// // //               </TouchableOpacity>
// // //             </View>
// // //           </View>
// // //         </View>
// // //       </Modal>
// // //     </View>
// // //   );

// // //   const renderHomeContent = () => (
// // //     <ScrollView
// // //       contentContainerStyle={styles.scrollContent}
// // //       showsVerticalScrollIndicator={false}
// // //     >
// // //       <View style={[styles.card, { maxWidth }]}>
// // //         <Text style={styles.title}>Good Morning!</Text>
// // //         <Text style={styles.subtitle}>Pratul Tiwari!</Text>
// // //         <Text style={styles.paragraph}>You haven't checked in today</Text>
// // //         <TouchableOpacity style={[styles.button, styles.managerButton]}>
// // //           <Text style={styles.buttonText}>Check in</Text>
// // //         </TouchableOpacity>
// // //       </View>

// // //       <View style={styles.taskHeader}>
// // //         <Text style={styles.taskTitle}>Your task</Text>
// // //         <TouchableOpacity onPress={() => setActiveScreen('tasks')}>
// // //           <Text style={styles.viewAllText}>View All</Text>
// // //         </TouchableOpacity>
// // //       </View>

// // //       <View style={[styles.card, { maxWidth }]}>
// // //         <Image
// // //           source={{ uri: 'https://via.placeholder.com/150' }}
// // //           style={styles.taskImage}
// // //         />
// // //         <Text style={styles.title}>No task on the Horizon!</Text>
// // //         <Text style={styles.paragraph}>
// // //           Add a task or ask management to add a new task to your bucket
// // //         </Text>
// // //       </View>

// // //       <View style={[styles.card, { maxWidth }]}>
// // //         <Text style={[styles.title, { marginBottom: 20, textAlign: 'center' }]}>
// // //           What would you like to do
// // //         </Text>
// // //         <FlatList
// // //           data={buttonList}
// // //           horizontal
// // //           renderItem={({ item }) => (
// // //             <TouchableOpacity style={styles.outlineButton}>
// // //               <Text>{item}</Text>
// // //             </TouchableOpacity>
// // //           )}
// // //           showsHorizontalScrollIndicator={false}
// // //           keyExtractor={(item, index) => index.toString()}
// // //         />
// // //       </View>

// // //       {/* Attendance, Leave, Salary sections */}
// // //       {['Attendance Details', 'Leave Balance', 'Salary Details'].map(
// // //         (title, idx) => (
// // //           <View key={title} style={{ marginTop: 24, maxWidth }}>
// // //             <Text
// // //               style={[styles.title, { textAlign: 'center', marginBottom: 16 }]}
// // //             >
// // //               {title}
// // //             </Text>
// // //             <View style={styles.card}>
// // //               {title === 'Attendance Details' ? (
// // //                 <>
// // //                   <View style={styles.listItem}>
// // //                     <Text style={styles.listLabel}>Present:</Text>
// // //                     <Text>18 days</Text>
// // //                   </View>
// // //                   <View style={styles.listItem}>
// // //                     <Text style={styles.listLabel}>Absent:</Text>
// // //                     <Text>2 days</Text>
// // //                   </View>
// // //                   <View style={styles.listItem}>
// // //                     <Text style={styles.listLabel}>Day Off:</Text>
// // //                     <Text>4 days</Text>
// // //                   </View>
// // //                 </>
// // //               ) : (
// // //                 <Text style={{ color: '#6B7280', textAlign: 'center' }}>
// // //                   No data available
// // //                 </Text>
// // //               )}
// // //             </View>
// // //           </View>
// // //         ),
// // //       )}
// // //     </ScrollView>
// // //   );

// // //   return (
// // //     <SafeAreaView style={styles.container}>
// // //       {/* Header */}
// // //       <View style={styles.header}>
// // //         <Text style={styles.headerTitle}>Nesscale</Text>
// // //         <View style={styles.headerButtons}>
// // //           <TouchableOpacity
// // //             onPress={() => setActiveScreen('manager')}
// // //             style={[styles.button, styles.managerButton]}
// // //           >
// // //             <Text style={styles.buttonText}>Manager View</Text>
// // //           </TouchableOpacity>
// // //           <TouchableOpacity
// // //             onPress={() => setActiveScreen('notification')}
// // //             style={[styles.button, styles.notificationButton]}
// // //           >
// // //             <Text style={{ fontWeight: '600' }}>Notification</Text>
// // //           </TouchableOpacity>
// // //         </View>
// // //       </View>

// // //       {/* Content Switch */}
// // //       {activeScreen === 'manager'
// // //         ? renderManagerView()
// // //         : activeScreen === 'notification'
// // //         ? renderNotification()
// // //         : activeScreen === 'tasks'
// // //         ? renderTasks()
// // //         : renderHomeContent()}
// // //     </SafeAreaView>
// // //   );
// // // };

// // // const styles = StyleSheet.create({
// // //   container: { flex: 1, backgroundColor: '#F9FAFB' },
// // //   header: {
// // //     flexDirection: 'row',
// // //     justifyContent: 'space-between',
// // //     alignItems: 'center',
// // //     padding: 16,
// // //     backgroundColor: '#F3F4F6',
// // //     elevation: 3,
// // //   },
// // //   headerTitle: { fontSize: 20, fontWeight: 'bold' },
// // //   headerButtons: { flexDirection: 'row' },
// // //   button: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 6 },
// // //   managerButton: { backgroundColor: '#2563EB', marginRight: 12 },
// // //   notificationButton: { backgroundColor: '#D1D5DB' },
// // //   buttonText: { color: 'white', fontWeight: '600' },
// // //   scrollContent: { padding: 16, paddingBottom: 48 },
// // //   card: {
// // //     backgroundColor: 'white',
// // //     borderRadius: 12,
// // //     padding: 20,
// // //     shadowColor: '#000',
// // //     shadowOffset: { width: 0, height: 2 },
// // //     shadowOpacity: 0.1,
// // //     shadowRadius: 5,
// // //     elevation: 3,
// // //     marginBottom: 20,
// // //   },
// // //   title: { fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
// // //   subtitle: { fontSize: 18, marginBottom: 12 },
// // //   paragraph: { fontSize: 16, color: '#4B5563', marginBottom: 20 },
// // //   taskHeader: {
// // //     flexDirection: 'row',
// // //     justifyContent: 'space-between',
// // //     alignItems: 'center',
// // //     width: '100%',
// // //     paddingHorizontal: 8,
// // //     marginTop: 16,
// // //     marginBottom: 12,
// // //   },
// // //   taskTitle: { fontSize: 18, fontWeight: '600' },
// // //   viewAllText: { color: '#2563EB', fontWeight: '600' },
// // //   taskImage: { width: 128, height: 128, marginBottom: 16, alignSelf: 'center' },
// // //   buttonsRow: { flexDirection: 'row', paddingRight: 8 },
// // //   outlineButton: {
// // //     borderWidth: 1,
// // //     borderColor: '#9CA3AF',
// // //     paddingHorizontal: 12,
// // //     paddingVertical: 6,
// // //     borderRadius: 8,
// // //     marginRight: 8,
// // //   },
// // //   listItem: {
// // //     flexDirection: 'row',
// // //     justifyContent: 'space-between',
// // //     paddingVertical: 6,
// // //   },
// // //   listLabel: { fontWeight: '600' },
// // //   grid: {
// // //     flexDirection: 'row',
// // //     flexWrap: 'wrap',
// // //     justifyContent: 'space-between',
// // //     gap: 16,
// // //   },
// // //   count: { fontSize: 24, fontWeight: 'bold' },

// // //   // Modal styles
// // //   modalOverlay: {
// // //     flex: 1,
// // //     backgroundColor: 'rgba(0,0,0,0.3)',
// // //     justifyContent: 'center',
// // //     padding: 24,
// // //   },
// // //   modalContent: {
// // //     backgroundColor: 'white',
// // //     borderRadius: 16,
// // //     padding: 20,
// // //     gap: 12,
// // //   },
// // //   input: {
// // //     borderWidth: 1,
// // //     borderColor: '#D1D5DB',
// // //     borderRadius: 8,
// // //     paddingHorizontal: 12,
// // //     paddingVertical: 8,
// // //   },
// // // });

// // // export default HomePage;


// // import React, { useState } from 'react';
// // import { SafeAreaView, StyleSheet } from 'react-native';
// // import HomeScreen from './src/screens/HomeScreen';
// // import AddFaceScreen from './src/screens/AddFaceScreen';
// // import MatchFaceScreen from './src/screens/MatchFaceScreen';
// // import HomePage from './HomePage';
// // export default function App() {
// //   const [screen, setScreen] = useState('home');

// //   const goTo = (next) => () => setScreen(next);

// //   return (
// //     <SafeAreaView style={styles.container}>
// //       {screen === 'home' && <HomePage goToAdd={goTo('add')} goToMatch={goTo('match')} />}
// //       {screen === 'add' && <AddFaceScreen goBack={goTo('home')} />}
// //       {screen === 'match' && <MatchFaceScreen goBack={goTo('home')} />}
// //     </SafeAreaView>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     backgroundColor: '#0f172a',
// //   },
// // });
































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
//       <Text style={styles.title}>Manager View</Text>
//       <View style={styles.grid}>
//         {[
//           { label: 'Clock In', count: 48, color: '#16a34a' },
//           { label: 'Clock Out', count: 10, color: '#db2777' },
//           { label: 'Not Clock in', count: 7, color: '#ca8a04' },
//           { label: 'On Leave', count: 10, color: '#dc2626' },
//           { label: 'Approval', count: 13, color: '#f472b6' },
//           { label: 'Tasks', count: 40, color: '#2563eb' },
//         ].map((item, index) => (
//           <View key={index} style={styles.card}>
//             <Text style={[styles.count, { color: item.color }]}>
//               {item.count}
//             </Text>
//             <Text>{item.label}</Text>
//           </View>
//         ))}
//       </View>
//       <View style={styles.card}>
//         <View style={styles.taskHeader}>
//           <Text style={styles.taskTitle}>Approval Requests</Text>
//           <TouchableOpacity>
//             <Text style={styles.viewAllText}>View All ➔</Text>
//           </TouchableOpacity>
//         </View>
//         <Text style={{ color: '#9ca3af', textAlign: 'center' }}>
//           No Workflow Requests Found!
//         </Text>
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

//       <View style={[styles.card, { maxWidth, backgroundColor: '#7C3AED' }]}>
//         <Text style={styles.taskCardTitle}>Website Design</Text>
//         <Text style={styles.taskCardSubtitle}>10 Task pending</Text>

//         <View style={styles.avatarContainer}>
//           <View style={[styles.avatar, { backgroundColor: '#F59E0B' }]}>
//             <Text style={styles.avatarText}>👤</Text>
//           </View>
//           <View style={[styles.avatar, { backgroundColor: '#EF4444' }]}>
//             <Text style={styles.avatarText}>👤</Text>
//           </View>
//           <View style={[styles.avatar, { backgroundColor: '#8B5CF6' }]}>
//             <Text style={styles.avatarText}>👤</Text>
//           </View>
//           <View style={styles.avatarMore}>
//             <Text style={styles.avatarMoreText}>2+</Text>
//           </View>
//         </View>

//         <View style={styles.progressContainer}>
//           <Text style={styles.progressLabel}>Progress</Text>
//           <Text style={styles.progressPercent}>60%</Text>
//         </View>
//         <View style={styles.progressBar}>
//           <View style={styles.progressFill} />
//         </View>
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
//   taskCardContainer: {
//     width: '100%',
//     marginBottom: 20,
//   },
//   taskCard: {
//     backgroundColor: '#7C3AED',
//     borderRadius: 16,
//     padding: 20,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 5,
//   },
//   taskCardTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: 'white',
//     marginBottom: 4,
//   },
//   taskCardSubtitle: {
//     fontSize: 14,
//     color: 'rgba(255, 255, 255, 0.8)',
//     marginBottom: 16,
//   },
//   avatarContainer: {
//     flexDirection: 'row',
//     marginBottom: 16,
//     alignItems: 'center',
//   },
//   avatar: {
//     width: 32,
//     height: 32,
//     borderRadius: 16,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: -8,
//     borderWidth: 2,
//     borderColor: 'white',
//   },
//   avatarText: {
//     fontSize: 16,
//   },
//   avatarMore: {
//     width: 32,
//     height: 32,
//     borderRadius: 16,
//     backgroundColor: 'rgba(255, 255, 255, 0.2)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 2,
//     borderColor: 'white',
//   },
//   avatarMoreText: {
//     color: 'white',
//     fontSize: 12,
//     fontWeight: 'bold',
//   },
//   progressContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 8,
//   },
//   progressLabel: {
//     color: 'white',
//     fontSize: 14,
//   },
//   progressPercent: {
//     color: 'white',
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   progressBar: {
//     height: 6,
//     backgroundColor: 'rgba(255, 255, 255, 0.3)',
//     borderRadius: 3,
//     overflow: 'hidden',
//   },
//   progressFill: {
//     height: '100%',
//     width: '60%',
//     backgroundColor: '#FCD34D',
//     borderRadius: 3,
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



























  const renderTasks = () => (
    <View style={{ flex: 1, backgroundColor: '#F5F5F5' }}>
      {/* Header */}
      <View style={styles.taskScreenHeader}>
        <View style={styles.taskHeaderRow}>
          <TouchableOpacity
            onPress={() => setActiveScreen('home')}
            style={styles.backButton}
          >
            <Arrow name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.taskScreenTitle}>My Tasks</Text>
          <TouchableOpacity onPress={() => setShowTaskFilter(true)}>
            <View style={styles.filterIcon}>
              <Text style={{ fontSize: 18, color: '#7C3AED' }}>⚙</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Tab Buttons */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tabButton, activeTaskTab === 'today' && styles.activeTabButton]}
            onPress={() => setActiveTaskTab('today')}
          >
            <Text style={[styles.tabButtonText, activeTaskTab === 'today' && styles.activeTabButtonText]}>
              Today's Tasks
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tabButton, activeTaskTab === 'all' && styles.activeTabButton]}
            onPress={() => setActiveTaskTab('all')}
          >
            <Text style={[styles.tabButtonText, activeTaskTab === 'all' && styles.activeTabButtonText]}>
              All Tasks
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tabButton, activeTaskTab === 'created' && styles.activeTabButton]}
            onPress={() => setActiveTaskTab('created')}
          >
            <Text style={[styles.tabButtonText, activeTaskTab === 'created' && styles.activeTabButtonText]}>
              Created by Me
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content Area */}
      <View style={styles.taskContent}>
        <View style={styles.taskCard}>
          <Text style={styles.noTaskText}>
            {activeTaskTab === 'today' ? 'No Task Found' : 
             activeTaskTab === 'all' ? 'No Task Found' : 
             'No Task Found'}
          </Text>
        </View>
      </View>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.floatingButton}>
        <Text style={styles.floatingButtonText}>+</Text>
      </TouchableOpacity>

      {/* Filter Modal */}
      <Modal visible={showTaskFilter} transparent animationType="slide">
        <View style={styles.filterModalOverlay}>
          <View style={styles.filterModalContent}>
            <Text style={styles.filterModalTitle}>Filter Tasks</Text>
            
            {/* Project Dropdown */}
            <TouchableOpacity
              style={styles.filterDropdown}
              onPress={() => {
                setShowProjectDropdown(!showProjectDropdown);
                setShowPriorityDropdown(false);
                setShowStatusDropdown(false);
              }}
            >
              <View style={styles.dropdownRow}>
                <Text style={styles.dropdownIcon}>📋</Text>
                <Text style={styles.dropdownText}>
                  {selectedProject || 'Project'}
                </Text>
                <Text style={styles.dropdownArrow}>▼</Text>
              </View>
            </TouchableOpacity>
            
            {showProjectDropdown && (
              <View style={styles.dropdownOptions}>
                <Text style={styles.noOptionText}>No Project Available</Text>
              </View>
            )}

            {/* Priority Dropdown */}
            <TouchableOpacity
              style={styles.filterDropdown}
              onPress={() => {
                setShowPriorityDropdown(!showPriorityDropdown);
                setShowProjectDropdown(false);
                setShowStatusDropdown(false);
              }}
            >
              <View style={styles.dropdownRow}>
                <Text style={styles.dropdownIcon}>⚡</Text>
                <Text style={styles.dropdownText}>
                  {selectedPriority || 'Priority'}
                </Text>
                <Text style={styles.dropdownArrow}>▼</Text>
              </View>
            </TouchableOpacity>
            
            {showPriorityDropdown && (
              <View style={styles.dropdownOptions}>
                {priorityOptions.map((priority, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.dropdownOption}
                    onPress={() => {
                      setSelectedPriority(priority);
                      setShowPriorityDropdown(false);
                    }}
                  >
                    <Text style={styles.dropdownOptionText}>{priority}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* Status Dropdown */}
            <TouchableOpacity
              style={styles.filterDropdown}
              onPress={() => {
                setShowStatusDropdown(!showStatusDropdown);
                setShowProjectDropdown(false);
                setShowPriorityDropdown(false);
              }}
            >
              <View style={styles.dropdownRow}>
                <Text style={styles.dropdownIcon}>📊</Text>
                <Text style={styles.dropdownText}>
                  {selectedStatus || 'Status'}
                </Text>
                <Text style={styles.dropdownArrow}>▼</Text>
              </View>
            </TouchableOpacity>
            
            {showStatusDropdown && (
              <View style={styles.dropdownOptions}>
                {statusOptions.map((status, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.dropdownOption}
                    onPress={() => {
                      setSelectedStatus(status);
                      setShowStatusDropdown(false);
                    }}
                  >
                    <Text style={styles.dropdownOptionText}>{status}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* Action Buttons */}
            <View style={styles.filterButtonRow}>
              <TouchableOpacity
                style={styles.clearButton}
                onPress={() => {
                  setSelectedProject('');
                  setSelectedPriority('');
                  setSelectedStatus('');
                  setShowProjectDropdown(false);
                  setShowPriorityDropdown(false);
                  setShowStatusDropdown(false);
                }}
              >
                <Text style={styles.clearButtonText}>Clear</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.applyButton}
                onPress={() => {
                  setShowTaskFilter(false);
                  setShowProjectDropdown(false);
                  setShowPriorityDropdown(false);
                  setShowStatusDropdown(false);
                }}
              >
                <Text style={styles.applyButtonText}>Apply</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );