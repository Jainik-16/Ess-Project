import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import Arrow from '../../assets/icons/Arrow.svg';
import UpArrow from '../../assets/icons/UpArrow.svg';
import Add2 from '../../assets/icons/Add2.svg';
import Downarrow from '../../assets/icons/Downarrow.svg'; // ✅ Your SVG

const ApplyExpense = ({ onCancel, onApply }) => {
  const [companyOpen, setCompanyOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState('Demo');
  const [companies, setCompanies] = useState([
    { label: 'Demo', value: 'Demo' },
    { label: 'Company A', value: 'Company A' },
    { label: 'Company B', value: 'Company B' },
  ]);

  const [costOpen, setCostOpen] = useState(false);
  const [selectedCostCenter, setSelectedCostCenter] = useState('Main - D');
  const [costCenters, setCostCenters] = useState([
    { label: 'Main - D', value: 'Main - D' },
    { label: 'Secondary - A', value: 'Secondary - A' },
    { label: 'Tertiary - B', value: 'Tertiary - B' },
  ]);

  const addExpense = () => {
    console.log('Add expense clicked');
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    }
  };

  const handleApply = () => {
    if (onApply) {
      onApply();
    }
  };

  const CustomArrow = () => <Downarrow width={20} height={20} />;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleCancel}>
            <Arrow size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Apply Expense</Text>
        </View>

        {/* Form Content */}
        <View style={styles.content}>
          {/* Company Dropdown */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Company</Text>
            <DropDownPicker
              open={companyOpen}
              value={selectedCompany}
              items={companies}
              setOpen={setCompanyOpen}
              setValue={setSelectedCompany}
              setItems={setCompanies}
              style={styles.dropdown}
              dropDownContainerStyle={styles.dropdownContainer}
              ArrowDownIconComponent={CustomArrow}
              ArrowUpIconComponent={CustomArrow}
            />
          </View>

          {/* Cost Center Dropdown */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Cost Center</Text>
            <DropDownPicker
              open={costOpen}
              value={selectedCostCenter}
              items={costCenters}
              setOpen={setCostOpen}
              setValue={setSelectedCostCenter}
              setItems={setCostCenters}
              style={styles.dropdown}
              dropDownContainerStyle={styles.dropdownContainer}
              ArrowDownIconComponent={CustomArrow}
              ArrowUpIconComponent={CustomArrow}
            />
          </View>

          {/* Expenses Section */}
          <View style={styles.expensesSection}>
            <View style={styles.expensesHeader}>
              <Text style={styles.expensesTitle}>Expenses</Text>
              <TouchableOpacity style={styles.addButton} onPress={addExpense}>
                {/* <Add2 size={24} /> */}
                <Text style={styles.addButtonText}>Add</Text>
                  <Add2 size={24}  style={styles.addButtonIcon}/>
              </TouchableOpacity>
            </View>
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No expenses added</Text>
            </View>
          </View>

          {/* Attachments Section */}
          <TouchableOpacity style={styles.attachmentsButton}>
            <UpArrow width={24} height={24} />
            <Text style={styles.attachmentsText}>Attachments</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Buttons */}
      <View style={styles.bottomButtons}>
        <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.applyButton} onPress={handleApply}>
          <Text style={styles.applyButtonText}>Apply</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  scrollView: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: { padding: 8, marginRight: 8 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#1f2937' },
  content: { padding: 16 },
  formGroup: { marginBottom: 20 },
  label: { fontSize: 14, color: '#6b7280', marginBottom: 8 },
  dropdown: {
    backgroundColor: '#ffffff',
    borderColor: '#d1d5db',
    minHeight: 50,
  },
  dropdownContainer: { borderColor: '#d1d5db' },
  expensesSection: { marginBottom: 24 },
  expensesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  expensesTitle: { fontSize: 16, fontWeight: '600', color: '#1f2937' },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#f6f7f9ff',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#7C3AED',
  },
  addButtonIcon: {
  width: 16,
  height: 16,
},
  addButtonText: { color: '#7C3AED', fontSize: 14, fontWeight: '500' ,marginRight: 6, },
  emptyState: {
    backgroundColor: '#ffffff',
    padding: 40,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  emptyStateText: { color: '#9ca3af', fontSize: 14 },
  attachmentsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  attachmentsText: { color: '#7C3AED', fontSize: 16, fontWeight: '500', marginLeft: 8 },
  bottomButtons: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 14,
    marginRight: 8,
    backgroundColor: '#ffffff',
    borderRadius: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  cancelButtonText: { color: '#6b7280', fontSize: 16, fontWeight: '500' },
  applyButton: {
    flex: 1,
    paddingVertical: 14,
    marginLeft: 8,
    backgroundColor: '#7C3AED',
    borderRadius: 25,
    alignItems: 'center',
  },
  applyButtonText: { color: '#ffffff', fontSize: 16, fontWeight: '500' },
});

export default ApplyExpense;
