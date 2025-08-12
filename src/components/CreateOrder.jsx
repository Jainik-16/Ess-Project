// screens/CreateOrder.js
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import Arrow from '../../assets/icons/Arrow.svg';
import Downarrow from '../../assets/icons/Downarrow.svg';
import Add2 from '../../assets/icons/Add2.svg';
import UpArrow from '../../assets/icons/UpArrow.svg';

const CreateOrder = ({ onClose }) => {
  // State for form inputs
  const [company, setCompany] = useState('');
  const [costCenter, setCostCenter] = useState('');
  const [warehouse, setWarehouse] = useState('');
  const [customer, setCustomer] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('2025-07-30');
  const [items, setItems] = useState([]);

  // Dropdown options
  const companies = [
    { label: 'Select Company', value: '' },
    { label: 'Demo', value: 'demo' },
    { label: 'ABC Corp', value: 'abc_corp' },
    { label: 'XYZ Inc', value: 'xyz_inc' },
  ];

  const costCenters = [
    { label: 'Select Cost Center', value: '' },
    { label: 'Main - D', value: 'main_d' },
    { label: 'Branch - A', value: 'branch_a' },
    { label: 'Office - B', value: 'office_b' },
  ];

  const warehouses = [
    { label: 'Select Warehouse', value: '' },
    { label: 'Warehouse 1', value: 'warehouse_1' },
    { label: 'Warehouse 2', value: 'warehouse_2' },
    { label: 'Warehouse 3', value: 'warehouse_3' },
  ];

  const customers = [
    { label: 'Select Customer', value: '' },
    { label: 'John Doe', value: 'john_doe' },
    { label: 'Jane Smith', value: 'jane_smith' },
    { label: 'Alice Johnson', value: 'alice_johnson' },
  ];

  // Custom dropdown component
  const CustomDropdown = ({
    options,
    selectedValue,
    onValueChange,
    placeholder,
  }) => {
    const [isOpen, setIsOpen] = useState(false);
    const selectedOption = options.find(
      option => option.value === selectedValue,
    );

    return (
      <View style={styles.dropdownContainer}>
        <TouchableOpacity
          style={styles.dropdownButton}
          onPress={() => setIsOpen(!isOpen)}
        >
          <Text
            style={[
              styles.dropdownText,
              !selectedValue && styles.placeholderText,
            ]}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </Text>
          {/* <Text style={styles.dropdownArrow}>{isOpen ? '▲' : '▼'}</Text> */}
          <Downarrow width={20} height={20} />
        </TouchableOpacity>

        {isOpen && (
          <View style={styles.dropdownList}>
            {options.map((option, index) => (
              <TouchableOpacity
                key={index}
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

  // Handle form submission
  const handleSubmit = () => {
    // Validate required fields
    if (!company || !costCenter || !warehouse || !customer) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    console.log('Order Submitted:');
    console.log({
      company,
      costCenter,
      warehouse,
      customer,
      deliveryDate,
      items,
    });

    // Show success message
    Alert.alert('Success', 'Order created successfully!', [
      {
        text: 'OK',
        onPress: () => {
          if (onClose) {
            onClose();
          }
        },
      },
    ]);
  };

  // Handle adding an item
  const handleAddItem = () => {
    const newItem = {
      id: Date.now(), // Simple ID generation
      name: 'New Item',
      quantity: 1,
    };
    setItems(prevItems => [...prevItems, newItem]);
  };

  // Handle removing an item
  const handleRemoveItem = itemId => {
    setItems(prevItems => prevItems.filter(item => item.id !== itemId));
  };

  // Handle scanning an item (placeholder)
  const handleScanItem = () => {
    Alert.alert('Scanner', 'Barcode scanner functionality coming soon!');
  };

  // Handle cancel
  const handleCancel = () => {
    Alert.alert(
      'Cancel',
      'Are you sure you want to cancel? All changes will be lost.',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes',
          style: 'destructive',
          onPress: () => {
            if (onClose) {
              onClose();
            }
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleCancel} style={styles.backButton}>
          <Arrow size={24} />
        </TouchableOpacity>
        <Text style={styles.headerText}>Create Order</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Form Fields */}
        <View style={styles.formContainer}>
          {/* Company Dropdown */}
          <View style={styles.inputField}>
            <Text style={styles.label}>Company *</Text>
            <CustomDropdown
              options={companies}
              selectedValue={company}
              onValueChange={setCompany}
              placeholder="Select Company"
            />
          </View>

          {/* Cost Center Dropdown */}
          <View style={styles.inputField}>
            <Text style={styles.label}>Cost Center *</Text>
            <CustomDropdown
              options={costCenters}
              selectedValue={costCenter}
              onValueChange={setCostCenter}
              placeholder="Select Cost Center"
            />
          </View>

          {/* Warehouse Dropdown */}
          <View style={styles.inputField}>
            <Text style={styles.label}>Warehouse *</Text>
            <CustomDropdown
              options={warehouses}
              selectedValue={warehouse}
              onValueChange={setWarehouse}
              placeholder="Select Warehouse"
            />
          </View>

          {/* Customer Dropdown */}
          <View style={styles.inputField}>
            <Text style={styles.label}>Customer *</Text>
            <CustomDropdown
              options={customers}
              selectedValue={customer}
              onValueChange={setCustomer}
              placeholder="Select Customer"
            />
          </View>

          {/* Delivery Date Input */}
          <View style={styles.inputField}>
            <Text style={styles.label}>Delivery Date</Text>
            <TextInput
              placeholder="Select Delivery Date"
              value={deliveryDate}
              onChangeText={setDeliveryDate}
              style={styles.textInput}
              keyboardType="default"
            />
          </View>

          {/* Add Item and Scan Item Buttons */}
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.addButtonItem}
              onPress={handleAddItem}
            >
              <Text style={styles.buttonText}>+ Add Item</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.scanButtonItem}
              onPress={handleScanItem}
            >
              <Text style={styles.buttonText}>📱 Scan Item</Text>
            </TouchableOpacity>
          </View>

          {/* Items List */}
          {items.length > 0 && (
            <View style={styles.itemsContainer}>
              <Text style={styles.itemsTitle}>Items ({items.length})</Text>
              {items.map(item => (
                <View key={item.id} style={styles.itemRow}>
                  <View style={styles.itemInfo}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemQuantity}>
                      Qty: {item.quantity}
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => handleRemoveItem(item.id)}
                    style={styles.removeButton}
                  >
                    <Text style={styles.removeButtonText}>×</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}

          {/* Attachments */}
          <View style={styles.attachmentsContainer}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 8,
              }}
            >
              {/* <Add2 width={20} height={20} style={{ marginRight: 8 }} /> */}
              <Text style={styles.attachmentsText}> Attachments</Text>
              {/* <UpArrow width={16} height={16} style={{ marginLeft: 8 }} /> */}
            </View>
            <TouchableOpacity style={styles.attachButton}>
              <Text style={styles.attachButtonText}> Add Attachment</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Submit Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.createButton} onPress={handleSubmit}>
          <Text style={styles.createButtonText}>Create Order</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 24,
    color: '#7C3AED',
  },
  headerText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#343a40',
    flex: 1,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 40,
  },
  scrollContainer: {
    flex: 1,
  },
  formContainer: {
    padding: 20,
  },
  inputField: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 8,
  },
  dropdownContainer: {
    position: 'relative',
    zIndex: 1000,
  },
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
    minHeight: 50,
  },
  dropdownText: {
    fontSize: 16,
    color: '#495057',
    flex: 1,
  },
  placeholderText: {
    color: '#adb5bd',
  },
  dropdownArrow: {
    fontSize: 12,
    color: '#6c757d',
    marginLeft: 8,
  },
  dropdownList: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ced4da',
    borderTopWidth: 0,
    borderRadius: 8,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    maxHeight: 200,
    zIndex: 1001,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  dropdownItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f8f9fa',
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#495057',
  },
  selectedItem: {
    color: '#7C3AED',
    fontWeight: '600',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ced4da',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    minHeight: 50,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    gap: 12,
  },
  addButtonItem: {
    flex: 1,
    backgroundColor: '#e9ecef',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanButtonItem: {
    flex: 1,
    backgroundColor: '#e9ecef',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#673AB7',
    fontSize: 16,
    fontWeight: '600',
  },
  itemsContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  itemsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 12,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f8f9fa',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#495057',
  },
  itemQuantity: {
    fontSize: 14,
    color: '#6c757d',
    marginTop: 2,
  },
  removeButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#dc3545',
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  attachmentsContainer: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e9ecef',
    borderRadius: 8,
    padding: 16,
    marginBottom: 20,
  },
  attachmentsText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 12,
  },
  attachButton: {
    borderWidth: 2,
    borderColor: '#7C3AED',
    borderStyle: 'dashed',
    borderRadius: 8,
    paddingVertical: 20,
    alignItems: 'center',
  },
  attachButtonText: {
    color: '#7C3AED',
    fontSize: 16,
    fontWeight: '500',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#6c757d',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  createButton: {
    flex: 1,
    backgroundColor: '#7C3AED',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  createButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default CreateOrder;
