import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  SafeAreaView,
} from 'react-native';

// SVG imports
import HomeIcon from '../../assets/icons/Home.svg';
import UpdateIcon from '../../assets/icons/Update.svg';
import ApprovalIcon from '../../assets/icons/Approval.svg';
import ProfileIcon from '../../assets/icons/Profile.svg';
import Add from '../../assets/icons/Add.svg';

const BottomNav = ({ active, setActive, onAddPress }) => {
  const isActive = key => active === key;

  const navItems = [
    { key: 'Home', icon: HomeIcon, label: 'Home' },
    { key: 'Updates', icon: UpdateIcon, label: 'Updates' },
    { key: 'center', icon: Add, label: 'Add' },
    { key: 'Approval', icon: ApprovalIcon, label: 'Approval' },
    { key: 'Profile', icon: ProfileIcon, label: 'Profile' },
  ];

  const renderNavItem = item => {
    if (item.key === 'center') {
      return (
        <View key="center" style={styles.centerButtonContainer}>
          <TouchableOpacity
            style={styles.centerButton}
            onPress={onAddPress}
            activeOpacity={0.8}
          >
            <Add width={24} height={24} />
          </TouchableOpacity>
        </View>
      );
    }

    const IconComponent = item.icon;
    const active = isActive(item.key);

    return (
      <TouchableOpacity
        key={item.key}
        style={styles.navItem}
        onPress={() => setActive(item.key)}
        activeOpacity={0.7}
      >
        <View style={styles.iconContainer}>
          <IconComponent
            width={24}
            height={24}
            fill={active ? '#7C3AED' : '#8B9DC3'}
          />
        </View>
        <Text
          style={[
            styles.label,
            active ? styles.labelActive : styles.labelInactive,
          ]}
        >
          {item.label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>{navItems.map(renderNavItem)}</View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#F8FAFC',
  },
  container: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    minHeight: 80,
    ...Platform.select({
      ios: {
        shadowColor: '#64748B',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF', // keep background white always
    borderRadius: 12,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 48,
    height: 48,
    marginBottom: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  labelActive: {
    color: '#7C3AED',
  },
  labelInactive: {
    color: '#8B9DC3',
  },
  centerButtonContainer: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    flex: 1,
    paddingTop: 4,
  },  
  centerButton: {
    backgroundColor: '#7C3AED',
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#00000033',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.25,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  centerButtonPlus: {
    color: '#000000',
    fontSize: 28,
    lineHeight: 28,
  },
});

export default BottomNav;
