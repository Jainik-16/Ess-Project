import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Arrow from '../../assets/icons/Arrow.svg';
import Edit from '../../assets/icons/Edit.svg';

const EducationDetails = ({ setActiveTab }) => {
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
        <Text style={styles.headerTitle}>Education Details</Text>
      </View>

      {/* No Data Available Card */}
      <View style={styles.noDataCard}>
        <Text style={styles.noDataText}>No Data Available</Text>
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

export default EducationDetails;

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
  backButton: {
    padding: 8,
    borderRadius: 8,
  },
  placeholder: {
    width: 32,
  },
  editButton: {
    padding: 8,
    borderRadius: 8,
  },
  noDataCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  noDataText: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
    textAlign: 'center',
  },
});