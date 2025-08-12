import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  TouchableWithoutFeedback,
} from 'react-native';
import Arrow from '../../assets/icons/Arrow.svg';
import DownArrow from '../../assets/icons/Downarrow.svg';

const AppearanceScreen = ({ setActiveTab }) => {
  const [theme, setTheme] = useState('Light');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  const handleThemeChange = selectedTheme => {
    setTheme(selectedTheme);
    setIsDropdownOpen(false);
  };

  // Themes options
  const options = ['Light', 'Dark'];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setActiveTab('Profile')}>
          <Arrow size={24} fill="#8a2be2" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Appearance</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.label}>Theme Mode</Text>

        {/* Dropdown Button */}
        <View style={styles.dropdownWrapper}>
          <TouchableOpacity
            style={styles.dropdownButton}
            onPress={toggleDropdown}
            accessibilityRole="button"
            accessibilityLabel="Select Theme Mode"
          >
            <Text style={styles.dropdownButtonText}>{theme}</Text>
            <DownArrow width={16} height={16} fill="#8a2be2" />
          </TouchableOpacity>

          {/* Dropdown Options Modal */}
          <Modal visible={isDropdownOpen} transparent animationType="fade">
            <TouchableWithoutFeedback onPress={toggleDropdown}>
              <View style={styles.modalBackdrop}>
                <View style={styles.modalContainer}>
                  {options.map(option => {
                    const selected = theme === option;
                    return (
                      <TouchableOpacity
                        key={option}
                        style={styles.optionRow}
                        onPress={() => handleThemeChange(option)}
                      >
                        {/* Radio circle */}
                        <View style={styles.radioCircle}>
                          {selected && <View style={styles.selectedRb} />}
                        </View>
                        <Text
                          style={[
                            styles.optionText,
                            selected && styles.selectedText,
                          ]}
                        >
                          {option.charAt(0).toUpperCase() + option.slice(1)}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            </TouchableWithoutFeedback>
          </Modal>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 12,
    color: '#000',
  },
  content: { paddingHorizontal: 20, paddingTop: 20 },
  label: {
    fontSize: 12,
    color: '#8a2be2',
    fontWeight: '500',
    marginBottom: 4,
    alignSelf: 'flex-start',
    paddingBottom: 2,
  },
  dropdownWrapper: {
    borderWidth: 1,
    borderColor: '#8a2be2',
    borderRadius: 10,
    marginTop: 8,
    overflow: 'hidden',
  },
  dropdownButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#fff',
  },
  dropdownButtonText: { fontSize: 16, color: '#9B9B9B' },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 10,
    width: 200,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  radioCircle: {
    height: 18,
    width: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#8a2be2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  selectedRb: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#8a2be2',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
  selectedText: {
    fontWeight: '700',
    color: '#8a2be2',
  },
});

export default AppearanceScreen;