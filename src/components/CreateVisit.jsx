import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
} from 'react-native';
import Downarrow from '../../assets/icons/Downarrow.svg';

const CustomDropdown = ({ label, options, selectedValue, onValueChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find(opt => opt.value === selectedValue);

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity
        style={styles.dropdownButton}
        onPress={() => setIsOpen(!isOpen)}
        activeOpacity={0.7}
      >
        <Text style={[styles.dropdownText, !selectedValue && styles.placeholder]}>
          {selectedOption ? selectedOption.label : `Select ${label}`}
        </Text>
        <Downarrow
          size={24}
          style={{ transform: [{ rotate: isOpen ? '180deg' : '0deg' }] }}
        />
      </TouchableOpacity>
      {isOpen && (
        <View style={styles.dropdownList}>
          {options.map((option) => (
            <TouchableOpacity
              key={option.value}
              style={styles.dropdownItem}
              onPress={() => {
                onValueChange(option.value);
                setIsOpen(false);
              }}
            >
              <Text
                style={[
                  styles.dropdownItemText,
                  option.value === selectedValue && styles.selectedItem,
                ]}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

const CreateVisit = () => {
  const [customer, setCustomer] = useState('');
  const [visitType, setVisitType] = useState('');
  const [description, setDescription] = useState('');

  const customers = [
    { label: 'John Doe', value: 'john' },
    { label: 'Jane Smith', value: 'jane' },
    { label: 'Robert Brown', value: 'robert' },
  ];

  const visitTypes = [
    { label: 'Sales', value: 'sales' },
    { label: 'Support', value: 'support' },
    { label: 'Follow-up', value: 'follow_up' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Create Visit</Text>
      </View>

      <View style={styles.form}>
        <CustomDropdown
          label="Customer"
          options={customers}
          selectedValue={customer}
          onValueChange={setCustomer}
        />

        <CustomDropdown
          label="Visit Type"
          options={visitTypes}
          selectedValue={visitType}
          onValueChange={setVisitType}
        />

        <View style={styles.field}>
          <Text style={styles.label}>Description</Text>
          <TextInput
            style={styles.textInput}
            multiline
            numberOfLines={4}
            placeholder="Enter visit details..."
            value={description}
            onChangeText={setDescription}
            textAlignVertical="top"
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  content: { padding: 20 },
  header: { marginBottom: 20 },
  headerText: { fontSize: 24, fontWeight: '700', color: '#343a40', textAlign: 'center' },
  form: { flex: 1 },
  field: { marginBottom: 20 },
  label: { fontSize: 16, fontWeight: '600', color: '#495057', marginBottom: 8 },
  dropdownButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ced4da',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
  },
  dropdownText: { fontSize: 16, color: '#495057' },
  placeholder: { color: '#adb5bd' },
  dropdownList: {
    marginTop: 4,
    borderWidth: 1,
    borderColor: '#ced4da',
    borderRadius: 8,
    backgroundColor: '#fff',
    maxHeight: 150,
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f3f5',
  },
  dropdownItemText: { fontSize: 16, color: '#495057' },
  selectedItem: { fontWeight: '700', color: '#673AB7' },
  textInput: {
    borderWidth: 1,
    borderColor: '#ced4da',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    minHeight: 100,
  },
});

export default CreateVisit;
