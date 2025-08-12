// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   SafeAreaView,
//   Alert,
// } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';
// import DocumentPicker from 'react-native-document-picker';

// const OrdersScreen = ({ setActiveTab }) => {
//   const [uploadedFile, setUploadedFile] = useState(null);

//   const handleUpload = async () => {
//     try {
//       // For demo purposes, we'll simulate file upload
//       // In a real app, you would use DocumentPicker:
//       // const result = await DocumentPicker.pick({
//       //   type: [DocumentPicker.types.allFiles],
//       // });
      
//       // Simulate successful upload
//       setUploadedFile('Document uploaded successfully');
      
//       // Optional: Show success alert
//       Alert.alert('Success', 'Document uploaded successfully!');
//     } catch (error) {
//       if (!DocumentPicker.isCancel(error)) {
//         Alert.alert('Error', 'Failed to upload document');
//       }
//     }
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => setActiveTab('Home')}>
//           <Ionicons name="arrow-back" size={24} color="#666" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Orders</Text>
//       </View>

//       {/* Content */}
//       <View style={styles.ordersContent}>
//         <View style={styles.emptyStateContainer}>
//           <View style={styles.emptyStateCard}>
//             {/* Empty state icon */}
//             <View style={styles.emptyIconContainer}>
//               <Ionicons name="document-outline" size={40} color="#ccc" />
//             </View>
            
//             <Text style={styles.emptyStateText}>No Data Available</Text>
            
//             {/* Upload Button */}
//             <TouchableOpacity style={styles.uploadButton} onPress={handleUpload}>
//               <View style={styles.uploadIconContainer}>
//                 <Ionicons name="cloud-upload-outline" size={20} color="#8a2be2" />
//               </View>
//               <Text style={styles.uploadButtonText}>Upload Document</Text>
//             </TouchableOpacity>

//             {uploadedFile && (
//               <View style={styles.successContainer}>
//                 <Text style={styles.successText}>✓ {uploadedFile}</Text>
//               </View>
//             )}
//           </View>
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f7f7f7',
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//     paddingHorizontal: 20,
//     paddingVertical: 16,
//     borderBottomWidth: 1,
//     borderBottomColor: '#e0e0e0',
//   },
//   headerTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     marginLeft: 12,
//     color: '#333',
//   },
//   ordersContent: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 32,
//   },
//   emptyStateContainer: {
//     width: '100%',
//     maxWidth: 300,
//   },
//   emptyStateCard: {
//     backgroundColor: '#fff',
//     borderRadius: 20,
//     padding: 32,
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 4,
//   },
//   emptyIconContainer: {
//     width: 64,
//     height: 64,
//     backgroundColor: '#f5f5f5',
//     borderRadius: 32,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 16,
//   },
//   emptyStateText: {
//     fontSize: 16,
//     color: '#999',
//     marginBottom: 32,
//     textAlign: 'center',
//   },
//   uploadButton: {
//     width: '100%',
//     borderWidth: 2,
//     borderColor: '#8a2be2',
//     borderStyle: 'dashed',
//     borderRadius: 12,
//     paddingVertical: 16,
//     paddingHorizontal: 20,
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#fafafa',
//   },
//   uploadIconContainer: {
//     width: 24,
//     height: 24,
//     backgroundColor: '#e6d7ff',
//     borderRadius: 12,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 12,
//   },
//   uploadButtonText: {
//     color: '#8a2be2',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   successContainer: {
//     marginTop: 16,
//     padding: 12,
//     backgroundColor: '#e8f5e8',
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: '#c3e6c3',
//   },
//   successText: {
//     color: '#2d5a2d',
//     fontSize: 14,
//     textAlign: 'center',
//   },
// });

// export default OrdersScreen;
