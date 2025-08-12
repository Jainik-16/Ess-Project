import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import Arrow from '../../assets/icons/Arrow.svg';

const PersonalDetails = ({ setActiveTab }) => {
  const personalData = {
    dateOfBirth: '2025-04-17',
    personalEmail: 'N/A',
    gender: 'Male',
    contactNumber: 'N/A',
    address: 'N/A',
    emergencyContactName: 'N/A',
    emergencyContactNumber: 'N/A',
    emergencyEmailAddress: 'N/A',
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => setActiveTab('Profile')}
          style={styles.backButton}
        >
          <Arrow name="arrow-back-outline" size={22} color="#7c3aed" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Personal Details</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Personal Details Card */}
      <View style={styles.card}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Date of Birth</Text>
          <Text style={styles.value}>{personalData.dateOfBirth}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.label}>Personal email address</Text>
          <Text style={styles.value}>{personalData.personalEmail}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.label}>Gender</Text>
          <Text style={styles.value}>{personalData.gender}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.label}>Contact number</Text>
          <Text style={styles.value}>{personalData.contactNumber}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.label}>Address</Text>
          <Text style={styles.value}>{personalData.address}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.label}>Emergency Contact Name</Text>
          <Text style={styles.value}>{personalData.emergencyContactName}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.label}>Emergency Contact Number</Text>
          <Text style={styles.value}>{personalData.emergencyContactNumber}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.label}>Emergency email address</Text>
          <Text style={styles.value}>{personalData.emergencyEmailAddress}</Text>
        </View>
      </View>
      
      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

export default PersonalDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fdfcff',
    paddingHorizontal: 20,
  },
  header: {
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  placeholder: {
    width: 24,
  },
  backButton: {
    padding: 8,
    borderRadius: 8,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 20,
    marginTop: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 3,
    borderWidth: 2,
    borderColor: '#fff', // Blue border to match screenshot
  },
  infoRow: {
    marginBottom: 20,
  },
  label: {
    color: '#6b7280',
    fontSize: 13,
    marginBottom: 4,
    fontWeight: '400',
  },
  value: {
    fontSize: 16,
    color: '#000',
    fontWeight: '600',
  },
});