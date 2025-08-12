import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import Arrow from '../../assets/icons/Arrow.svg';

const BankDetails = ({ setActiveTab }) => {
  const bankData = {
    bankName: 'N/A',
    accountNumber: 'N/A',
    iban: 'N/A',
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => setActiveTab('Profile')}
          style={styles.backButton}
        >
          <Arrow name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bank Details</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Bank Details Card */}
      <View style={styles.card}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Bank Name</Text>
          <Text style={styles.value}>{bankData.bankName}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Account Number</Text>
          <Text style={styles.value}>{bankData.accountNumber}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>IBAN</Text>
          <Text style={styles.value}>{bankData.iban}</Text>
        </View>
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

export default BankDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fdfcff',
    paddingHorizontal: 20,
  },
  header: {
    marginTop: 30,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginLeft: 12,
    flex: 1,
  },
  placeholder: {
    width: 32,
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
    borderColor: '#fff', 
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

