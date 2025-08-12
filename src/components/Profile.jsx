import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Switch,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Arrow from '../../assets/icons/Arrow.svg';
import Edit from '../../assets/icons/Edit.svg';
import ArrowOutlined from '../../assets/icons/ArrowOutlined.svg';
import ChangePassword from '../../assets/icons/ChangePassword.svg';
import Selectlanguage from '../../assets/icons/Selectlanguage.svg';
import Appearance from '../../assets/icons/Appearance.svg';
import Document from '../../assets/icons/Document.svg';
import Logout from '../../assets/icons/Logout.svg';
import Fingerprint from '../../assets/icons/Fingerprint.svg';

const Profile = ({ setActiveTab }) => {
  // Accept setActiveTab as prop

  const handleDetailNavigation = detailType => {
    switch (detailType) {
      case 'Personal Details':
        setActiveTab('PersonalDetails');
        break;
      case 'Education Details':
        setActiveTab('EducationDetails');
        break;
      case 'Bank Details':
        setActiveTab('BankDetails');
        break;
      default:
        break;
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Arrow name="create-outline" size={22} color="#7c3aed" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity>
          <Edit name="arrow-back-outline" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Profile Picture and Name */}
      <View style={styles.profileSection}>
        <Image
          source={{
            uri: 'https://randomuser.me/api/portraits/men/75.jpg',
          }}
          style={styles.profileImage}
        />
        <Text style={styles.profileName}>Smith</Text>
      </View>

      {/* Basic Info Card */}
      <View style={styles.card}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Employee ID</Text>
          <Text style={styles.value}>HR-EMP-000001</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Date of Joining</Text>
          <Text style={styles.value}>17-04-2025</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Official email address</Text>
          <Text style={styles.value}>info@octavision</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Contact number</Text>
          <Text style={styles.value}>N/A</Text>
        </View>
      </View>

      {/* Detail Sections */}
      <View style={styles.card}>
        {['Personal Details', 'Education Details', 'Bank Details'].map(item => (
          <TouchableOpacity
            key={item}
            style={styles.detailRow}
            onPress={() => handleDetailNavigation(item)} // Add onPress handler
          >
            <Text style={styles.detailText}>{item}</Text>
            <ArrowOutlined
              name="chevron-forward-outline"
              size={18}
              color="#aaa"
            />
          </TouchableOpacity>
        ))}
      </View>

      {/* Settings Section */}
      <View style={styles.card}>
        <View style={styles.switchRow}>
          <View style={styles.iconTextRow}>
            <Fingerprint width={20} height={20} style={styles.icon} />
            <Text style={styles.detailText}>Enable Fingerprint</Text>
          </View>
          <Switch value={false} />
        </View>
      </View>

      <View style={styles.card}>
        <TouchableOpacity
          style={styles.detailRow}
          onPress={() => setActiveTab('ChangePassword')}
        >
          <View style={styles.iconTextRow}>
            <ChangePassword width={20} height={20} style={styles.icon} />
            <Text style={[styles.detailText, { color: '#7c3aed' }]}>
              Change Password
            </Text>
          </View>
          <ArrowOutlined
            name="chevron-forward-outline"
            size={18}
            color="#aaa"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.detailRow}
          onPress={() => setActiveTab('SelectLanguage')}
        >
          <View style={styles.iconTextRow}>
            <Selectlanguage width={20} height={20} style={styles.icon} />
            <Text style={[styles.detailText, { color: '#7c3aed' }]}>
              Select Language
            </Text>
          </View>
          <ArrowOutlined
            name="chevron-forward-outline"
            size={18}
            color="#aaa"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.detailRow}
          onPress={() => setActiveTab('Appearance')}
        >
          <View style={styles.iconTextRow}>
            <Appearance width={20} height={20} style={styles.icon} />
            <Text style={[styles.detailText, { color: '#7c3aed' }]}>
              Appearance
            </Text>
          </View>
          <ArrowOutlined
            name="chevron-forward-outline"
            size={18}
            color="#aaa"
          />
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <TouchableOpacity
          style={styles.detailRow}
          onPress={() => setActiveTab('OrdersScreen')}
        >
          <View style={styles.iconTextRow}>
            <Document width={20} height={20} style={styles.icon} />
            <Text style={styles.detailText}>Documents</Text>
          </View>
          <ArrowOutlined
            name="chevron-forward-outline"
            size={18}
            color="#aaa"
          />
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <TouchableOpacity style={styles.detailRow}>
          <View style={styles.iconTextRow}>
            <Logout width={20} height={20} style={styles.icon} />
            <Text style={[styles.detailText, { color: 'red' }]}>Logout</Text>
          </View>
          <ArrowOutlined
            name="chevron-forward-outline"
            size={18}
            color="#aaa"
          />
        </TouchableOpacity>
      </View>
      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fdfcff',
    paddingHorizontal: 20,
  },
  header: {
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  profileSection: {
    alignItems: 'center',
    marginVertical: 20,
  },
  profileImage: {
    height: 90,
    width: 90,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#7c3aed',
  },
  profileName: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 3,
  },
  infoRow: {
    marginBottom: 10,
  },
  label: {
    color: '#999',
    fontSize: 13,
    marginBottom: 2,
  },
  value: {
    fontSize: 14,
    color: '#000',
  },
  detailText: {
    fontSize: 15,
    color: '#000',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  iconTextRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 10,
  },
});
