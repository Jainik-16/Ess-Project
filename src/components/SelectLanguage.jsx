import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import Arrow from '../../assets/icons/Arrow.svg';
// import Frame from '../../assets/icons/Frame.svg'

const SelectLanguage = ({ setActiveTab }) => {
  const [selectedLanguage, setSelectedLanguage] = useState('English');

  const languages = [
    { id: 1, name: 'English', code: 'en' },

  ];

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language.name);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => setActiveTab('Profile')}
          style={styles.backButton}
        >
          <Arrow name="arrow-back-outline" size={20} color="#7c3aed" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Select Language</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Language Selection */}
      <View style={styles.languageContainer}>
        {languages.map((language) => (
          <TouchableOpacity
            key={language.id}
            style={[
              styles.languageOption,
              selectedLanguage === language.name && styles.selectedLanguageOption
            ]}
            onPress={() => handleLanguageSelect(language)}
          >
            <Text style={[
              styles.languageText,
              selectedLanguage === language.name && styles.selectedLanguageText
            ]}>
              {language.name}
                </Text>
                {/* --------------------------------------------------- */}
                {selectedLanguage === language.name && <Arrow width={20} height={20} />}
                {/* {selectedLanguage === language.name && <Frame size={20} color="#8b5cf6" />} */}

          </TouchableOpacity>
        ))}
      </View>

      <View style={{ height: 50 }} />
    </ScrollView>
  );
};

export default SelectLanguage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 20,
  },
  header: {
    marginTop: 30,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000ff',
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
  languageContainer: {
    marginTop: 20,
  },
  languageOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  selectedLanguageOption: {
    borderWidth: 2,
    borderColor: '#8b5cf6',
    backgroundColor: '#F8F8F8',
  },
  languageText: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '500',
  },
  selectedLanguageText: {
    color: '#9B9B9B',
    fontWeight: '600',
  },
});

