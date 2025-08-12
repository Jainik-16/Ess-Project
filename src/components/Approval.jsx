import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

const Approval = () => {
  const [activeTab, setActiveTab] = useState('Team Leaves');

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Tabs */}
      <View style={styles.tabContainer}>
        <View style={styles.tabInner}>
          <TouchableOpacity
            style={
              activeTab === 'Team Leaves'
                ? styles.activeTab
                : styles.inactiveTab
            }
            onPress={() => setActiveTab('Team Leaves')}
          >
            <Text
              style={
                activeTab === 'Team Leaves'
                  ? styles.activeTabText
                  : styles.inactiveTabText
              }
            >
              Team Leaves
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={
              activeTab === 'Team Expense'
                ? styles.activeTab
                : styles.inactiveTab
            }
            onPress={() => setActiveTab('Team Expense')}
          >
            <Text
              style={
                activeTab === 'Team Expense'
                  ? styles.activeTabText
                  : styles.inactiveTabText
              }
            >
              Team Expense
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.contentContainer}>
        {activeTab === 'Team Leaves' ? (
          <View style={styles.card}>
            <Text style={styles.cardText}>No Leaves Requests Found!</Text>
          </View>
        ) : (
          <View style={styles.card}>
            <Text style={styles.cardText}>No Data Available</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

export default Approval;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fb',
    paddingBottom: 20,
  },
  tabContainer: {
    borderBottomWidth: 1,
    borderColor: '#e5e7eb', // Tailwind border-gray-200
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  tabInner: {
    flexDirection: 'row',
    maxWidth: 400,
    width: '100%',
    alignSelf: 'center',
  },
  activeTab: {
    flex: 1,
    paddingVertical: 16,
    borderBottomWidth: 2,
    borderBottomColor: '#7C3AED', // Tailwind blue-600
    alignItems: 'center',
  },
  inactiveTab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
  },
  activeTabText: {
    color: '#7C3AED', // Tailwind blue-700
    fontWeight: '600',
  },
  inactiveTabText: {
    color: '#6b7280', // Tailwind gray-500
  },
  contentContainer: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  card: {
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
  cardText: {
    color: '#9ca3af', // Tailwind gray-400
    fontWeight: '500',
    textAlign: 'center',
  },
});
