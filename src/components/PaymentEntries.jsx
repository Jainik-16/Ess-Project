// screens/PaymentEntries.js
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

const PaymentEntries = () => {
  const [showFilterModal, setShowFilterModal] = useState(false);

  // Filter states
  const [filterType, setFilterType] = useState('');
  const [postingDate, setPostingDate] = useState('');
  const [partyType, setPartyType] = useState('');
  const [status, setStatus] = useState('');
  const [party, setParty] = useState('');

  const toggleFilterModal = () => {
    setShowFilterModal(!showFilterModal);
  };

  const applyFilters = () => {
    console.log('Filters applied:', {
      type: filterType,
      postingDate,
      partyType,
      status,
      party,
    });
    toggleFilterModal();
  };

  const clearFilters = () => {
    setFilterType('');
    setPostingDate('');
    setPartyType('');
    setStatus('');
    setParty('');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with Title and Filter Button on Right */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Payment Entries</Text>
        <TouchableOpacity style={styles.filterButton} onPress={toggleFilterModal}>
          <Text style={styles.filterButtonText}>Filter</Text>
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        <View style={styles.noDataContainer}>
          <Text style={styles.noDataText}>No Data Available</Text>
        </View>
      </View>

      {/* Filter Modal */}
      <Modal visible={showFilterModal} animationType="slide" transparent={false}>
        <View style={styles.modalContainer}>
          {/* Modal Header */}
          <View style={styles.modalHeader}>
            <Text style={styles.modalHeaderText}>Filter Payment Entries</Text>
          </View>

          {/* Scrollable Filter Fields */}
          <ScrollView style={styles.filterFields}>
            {/* Type */}
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={filterType}
                onValueChange={setFilterType}
                style={styles.picker}
                dropdownIconColor="#673AB7"
              >
                <Picker.Item label="Select Type" value="" />
                <Picker.Item label="Cash" value="cash" />
                <Picker.Item label="Check" value="check" />
                <Picker.Item label="Credit Card" value="credit_card" />
              </Picker>
            </View>

            {/* Posting Date */}
            <View style={styles.inputField}>
              <TextInput
                placeholder="Posting Date"
                value={postingDate}
                onChangeText={setPostingDate}
                style={styles.textInput}
              />
            </View>

            {/* Party Type */}
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={partyType}
                onValueChange={setPartyType}
                style={styles.picker}
                dropdownIconColor="#673AB7"
              >
                <Picker.Item label="Select Party Type" value="" />
                <Picker.Item label="Customer" value="customer" />
                <Picker.Item label="Supplier" value="supplier" />
                <Picker.Item label="Vendor" value="vendor" />
              </Picker>
            </View>

            {/* Status */}
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={status}
                onValueChange={setStatus}
                style={styles.picker}
                dropdownIconColor="#673AB7"
              >
                <Picker.Item label="Select Status" value="" />
                <Picker.Item label="Pending" value="pending" />
                <Picker.Item label="Completed" value="completed" />
                <Picker.Item label="Cancelled" value="cancelled" />
              </Picker>
            </View>

            {/* Party */}
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={party}
                onValueChange={setParty}
                style={styles.picker}
                dropdownIconColor="#673AB7"
              >
                <Picker.Item label="Select Party" value="" />
                <Picker.Item label="John Doe" value="john_doe" />
                <Picker.Item label="Jane Smith" value="jane_smith" />
                <Picker.Item label="ABC Corp" value="abc_corp" />
              </Picker>
            </View>
          </ScrollView>

          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.clearButton} onPress={clearFilters}>
              <Text style={styles.buttonText}>Clear</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.applyButton} onPress={applyFilters}>
              <Text style={styles.buttonText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  filterButton: {
    backgroundColor: '#673AB7',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  filterButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  content: {
    flex: 1,
  },
  noDataContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  noDataText: {
    color: '#999',
    fontSize: 16,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  modalHeader: {
    backgroundColor: '#673AB7',
    padding: 16,
    alignItems: 'center',
  },
  modalHeaderText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  filterFields: {
    padding: 20,
  },
  pickerContainer: {
    height: 50,           // ✅ Critical: Set height for Android
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  picker: {
    height: 50,           // ✅ Required for Android
    color: '#000',
  },
  inputField: {
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  textInput: {
    height: 50,
    paddingHorizontal: 10,
    fontSize: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 20,
    marginTop: 10,
  },
  clearButton: {
    flex: 1,
    backgroundColor: '#F0F0F0',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 15,
    marginRight: 10,
    alignItems: 'center',
  },
  applyButton: {
    flex: 1,
    backgroundColor: '#673AB7',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 15,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default PaymentEntries;