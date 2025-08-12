import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

const data = [
  { label: 'Clock In', count: 48, color: '#16a34a' },
  { label: 'Clock Out', count: 10, color: '#db2777' },
  { label: 'Not Clock in', count: 7, color: '#ca8a04' },
  { label: 'On Leave', count: 10, color: '#dc2626' },
  { label: 'Approval', count: 13, color: '#f472b6' },
  { label: 'Tasks', count: 40, color: '#2563eb' },
];

const ManagerView = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Manager View</Text>
        </View>

        {/* Grid Cards */}
        <View style={styles.grid}>
          {data.map((item, index) => (
            <View key={index} style={styles.card}>
              <Text style={[styles.count, { color: item.color }]}>
                {item.count}
              </Text>
              <Text style={styles.label}>{item.label}</Text>
            </View>
          ))}
        </View>

        {/* Approval Section */}
        <View style={styles.approvalContainer}>
          <View style={styles.approvalHeader}>
            <Text style={styles.approvalTitle}>Approval Requests</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>View All ➔</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.approvalBox}>
            <Text style={styles.approvalText}>No Workflow Requests Found!</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ManagerView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb', // gray-50
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 80, // space for bottom nav if any
  },
  header: {
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb', // gray-200
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  count: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  label: {
    color: '#374151', // gray-700
    marginTop: 4,
  },
  approvalContainer: {
    marginTop: 24,
  },
  approvalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  approvalTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  viewAll: {
    fontSize: 14,
    color: '#3b82f6', // blue-500
  },
  approvalBox: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  approvalText: {
    color: '#9ca3af', // gray-400
  },
});
