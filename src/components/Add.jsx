// // import React from 'react';
// // import {
// //   StyleSheet,
// //   Text,
// //   View,
// //   TouchableOpacity,
// //   ScrollView,
// // } from 'react-native';

// // import ApplyExpenseIcon from '../../assets/icons/ApplyExpense.svg';
// // import ApplyLeaveIcon from '../../assets/icons/ApplyLeave.svg';
// // import CreateOrderIcon from '../../assets/icons/CreateOrder.svg';
// // import CreateVisitIcon from '../../assets/icons/CreateVisit.svg';
// // import CreateTaskIcon from '../../assets/icons/CreateTask.svg';
// // import PaymentEntryIcon from '../../assets/icons/PaymentEntry.svg';
// // import X from '../../assets/icons/X.svg';
// // import ArrowOutlined from '../../assets/icons/ArrowOutlined.svg';

// // const actions = [
// //   { label: 'Apply Expense', icon: ApplyExpenseIcon },
// //   { label: 'Apply Leave', icon: ApplyLeaveIcon },
// //   { label: 'Create Order', icon: CreateOrderIcon },
// //   { label: 'Create Visit', icon: CreateVisitIcon },
// //   { label: 'Create Task', icon: CreateTaskIcon },
// //   { label: 'Payment Entry', icon: PaymentEntryIcon },
// // ];

// // const Add = ({ onClose, setActiveTab }) => {
// //   const handlePress = (label) => {
// //     if (label === 'Apply Expense') {
// //       setActiveTab('ApplyExpense'); // Switch to ApplyExpense page
// //       onClose(); // Then close the Add modal
// //     }
// //     // Add other conditions for other actions if needed
// //   };

// //   return (
// //     <View style={styles.overlay}>
// //       <View style={styles.card}>
// //         {/* Header with close button */}
// //         <View style={styles.header}>
// //           <Text style={styles.title}>Quick Actions</Text>
// //           <TouchableOpacity
// //             onPress={onClose}
// //             style={styles.closeBtn}
// //             activeOpacity={0.7}
// //           >
// //             <X width={14} height={14} fill="#FFFFFF" />
// //           </TouchableOpacity>
// //         </View>

// //         <ScrollView
// //           contentContainerStyle={styles.scrollContent}
// //           showsVerticalScrollIndicator={false}
// //         >
// //           {actions.map((item, index) => (
// //             <TouchableOpacity
// //               key={index}
// //               style={styles.row}
// //               onPress={() => handlePress(item.label)} // call handlePress here
// //             >
// //               <View style={styles.itemContent}>
// //                 <item.icon width={24} height={24} />
// //                 <Text style={styles.label}>{item.label}</Text>
// //               </View>
// //               <ArrowOutlined width={16} height={16} />
// //             </TouchableOpacity>
// //           ))}
// //         </ScrollView>
// //       </View>
// //     </View>
// //   );
// // };

// // export default Add;

// // const styles = StyleSheet.create({
// //   overlay: {
// //     position: 'absolute',
// //     top: 0,
// //     left: 0,
// //     right: 0,
// //     bottom: 0,
// //     backgroundColor: 'rgba(0,0,0,0.4)',
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     zIndex: 1000,
// //   },
// //   card: {
// //     width: 250,
// //     borderRadius: 12,
// //     backgroundColor: '#FFFFFF',
// //     padding: 0,
// //     shadowColor: '#000',
// //     shadowOffset: { width: 0, height: 2 },
// //     shadowOpacity: 0.1,
// //     shadowRadius: 6,
// //     elevation: 3,
// //     marginTop: 300,
// //   },
// //   header: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     alignItems: 'center',
// //     padding: 16,
// //     borderBottomWidth: 1,
// //     borderBottomColor: '#E5E7EB',
// //   },
// //   title: {
// //     fontSize: 18,
// //     fontWeight: '600',
// //     color: '#111827',
// //   },
// //   scrollContent: {
// //     paddingVertical: 8,
// //   },
// //   row: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     justifyContent: 'space-between',
// //     paddingVertical: 12,
// //     paddingHorizontal: 16,
// //     borderBottomWidth: 1,
// //     borderBottomColor: '#F3F4F6',
// //   },
// //   itemContent: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     gap: 12,
// //   },
// //   label: {
// //     fontSize: 15,
// //     color: '#111827',
// //     fontWeight: '500',
// //   },
// //   closeBtn: {
// //     width: 32,
// //     height: 32,
// //     borderRadius: 16,
// //     backgroundColor: '#f8f8f8ff',
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //   },
// // });

// import React from 'react';
// import {
//   StyleSheet,
//   Text,
//   View,
//   TouchableOpacity,
//   ScrollView,
//   Alert,
// } from 'react-native';

// import ApplyExpenseIcon from '../../assets/icons/ApplyExpense.svg';
// import ApplyLeaveIcon from '../../assets/icons/ApplyLeave.svg';
// import CreateOrderIcon from '../../assets/icons/CreateOrder.svg';
// import CreateVisitIcon from '../../assets/icons/CreateVisit.svg';
// import CreateTaskIcon from '../../assets/icons/CreateTask.svg';
// import PaymentEntryIcon from '../../assets/icons/PaymentEntry.svg';
// import X from '../../assets/icons/X.svg';
// import ArrowOutlined from '../../assets/icons/ArrowOutlined.svg';

// const actions = [
//   { label: 'Apply Expense', icon: ApplyExpenseIcon },
//   { label: 'Apply Leave', icon: ApplyLeaveIcon },
//   { label: 'Create Order', icon: CreateOrderIcon },
//   { label: 'Create Visit', icon: CreateVisitIcon },
//   { label: 'Create Task', icon: CreateTaskIcon },
//   { label: 'Payment Entry', icon: PaymentEntryIcon },
// ];

// const Add = ({ onClose, setActiveTab }) => {
//   const handlePress = label => {
//     // Alert.alert('Successs');
//     console.log(label);
//     if (label === 'Apply Expense') {
//       setActiveTab('ApplyExpense'); // Switch page
//       // onClose(); // Close modal
//     }
//     // Add other actions here if needed
//   };

//   return (
//     <View style={styles.overlay}>
//       <View style={styles.card}>
//         <View style={styles.header}>
//           <Text style={styles.title}>Quick Actions</Text>
//           <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
//             <X width={14} height={14} fill="#FFFFFF" />
//           </TouchableOpacity>
//         </View>
//         <ScrollView
//           contentContainerStyle={styles.scrollContent}
//           showsVerticalScrollIndicator={false}
//         >
//           {actions.map((item, index) => (
//             <TouchableOpacity
//               key={index}
//               style={styles.row}
//               onPress={() => handlePress(item.label)} // Important!
//             >
//               <View style={styles.itemContent}>
//                 <item.icon width={24} height={24} />
//                 <Text style={styles.label}>{item.label}</Text>
//               </View>
//               <ArrowOutlined width={16} height={16} />
//             </TouchableOpacity>
//           ))}
//         </ScrollView>
//       </View>
//     </View>
//   );
// };

// export default Add;

// const styles = StyleSheet.create({
//   overlay: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     backgroundColor: 'rgba(0,0,0,0.4)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     zIndex: 1000,
//   },
//   card: {
//     width: 250,
//     borderRadius: 12,
//     backgroundColor: '#FFFFFF',
//     padding: 0,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 6,
//     elevation: 3,
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 16,
//     borderBottomWidth: 1,
//     borderBottomColor: '#E5E7EB',
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#111827',
//   },
//   scrollContent: {
//     paddingVertical: 8,
//   },
//   row: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingVertical: 12,
//     paddingHorizontal: 16,
//     borderBottomWidth: 1,
//     borderBottomColor: '#F3F4F6',
//   },
//   itemContent: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//   },
//   label: {
//     fontSize: 15,
//     color: '#111827',
//     fontWeight: '500',
//   },
//   closeBtn: {
//     width: 32,
//     height: 32,
//     borderRadius: 16,
//     backgroundColor: '#f8f8f8',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });





import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';

import ApplyExpenseIcon from '../../assets/icons/ApplyExpense.svg';
import ApplyLeaveIcon from '../../assets/icons/ApplyLeave.svg';
import CreateOrderIcon from '../../assets/icons/CreateOrder.svg';
import CreateVisitIcon from '../../assets/icons/CreateVisit.svg';
import CreateTaskIcon from '../../assets/icons/CreateTask.svg';
import PaymentEntryIcon from '../../assets/icons/PaymentEntry.svg';
import X from '../../assets/icons/X.svg';
import ArrowOutlined from '../../assets/icons/ArrowOutlined.svg';

const actions = [
  { 
    label: 'Apply Expense', 
    icon: ApplyExpenseIcon,
    screen: 'ApplyExpense',
    available: true 
  },
  { 
    label: 'Apply Leave', 
    icon: ApplyLeaveIcon,
    screen: 'ApplyLeave', // Add this screen to your app
    available: true // Set to true when screen is implemented
  },
  { 
    label: 'Create Order', 
    icon: CreateOrderIcon,
    screen: 'CreateOrder',
    available: true 
  },
  { 
    label: 'Create Visit', 
    icon: CreateVisitIcon,
    screen: 'CreateVisit',
    available: true 
  },
  { 
    label: 'Create Task', 
    icon: CreateTaskIcon,
    screen: 'CreateTask', // Add this screen to your app
    available: false // Set to true when screen is implemented
  },
  { 
    label: 'Payment Entry', 
    icon: PaymentEntryIcon,
    screen: 'PaymentEntries',
    available: true 
  },
];

const Add = ({ onClose, setActiveTab }) => {
  const handlePress = (item) => {
    console.log('Action pressed:', item.label);
    
    if (!item.available) {
      Alert.alert(
        'Coming Soon',
        `${item.label} feature is not available yet.`,
        [{ text: 'OK' }]
      );
      return;
    }

    // Navigate to the corresponding screen
    if (item.screen) {
      setActiveTab(item.screen);
      // Note: Don't call onClose() here as the screen transition will handle the modal closure
    }
  };

  return (
    <View style={styles.overlay}>
      <TouchableOpacity 
        style={styles.overlayTouchable} 
        activeOpacity={1} 
        onPress={onClose}
      >
        <View style={styles.card} onStartShouldSetResponder={() => true}>
          <View style={styles.header}>
            <Text style={styles.title}>Quick Actions</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X width={14} height={14} fill="#666666" />
            </TouchableOpacity>
          </View>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {actions.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.row,
                  !item.available && styles.disabledRow,
                  index === actions.length - 1 && styles.lastRow
                ]}
                onPress={() => handlePress(item)}
                disabled={!item.available}
              >
                <View style={styles.itemContent}>
                  <View style={[
                    styles.iconContainer,
                    !item.available && styles.disabledIcon
                  ]}>
                    <item.icon width={24} height={24} />
                  </View>
                  <Text style={[
                    styles.label,
                    !item.available && styles.disabledLabel
                  ]}>
                    {item.label}
                  </Text>
                  {!item.available && (
                    <View style={styles.comingSoonBadge}>
                      <Text style={styles.comingSoonText}>Soon</Text>
                    </View>
                  )}
                </View>
                <ArrowOutlined 
                  width={16} 
                  height={16} 
                  fill={item.available ? "#666666" : "#CCCCCC"} 
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default Add;

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  overlayTouchable: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  card: {
    width: 280,
    maxHeight: '80%',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F5',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F9FAFB',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  scrollContent: {
    paddingVertical: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F9FAFB',
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  disabledRow: {
    opacity: 0.6,
  },
  itemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  disabledIcon: {
    backgroundColor: '#F9FAFB',
  },
  label: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '500',
    flex: 1,
  },
  disabledLabel: {
    color: '#9CA3AF',
  },
  comingSoonBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 8,
  },
  comingSoonText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#D97706',
    textTransform: 'uppercase',
  },
});