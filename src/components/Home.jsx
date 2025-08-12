import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  TextInput,
  Modal,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
// import Icon from 'react-native-vector-icons/Ionicons'; // arrow icon
import ManagerViewIcon from '../../assets/icons/ManagerView.svg';
import NotificationIcon from '../../assets/icons/Notification.svg';
import Downarrow from '../../assets/icons/Downarrow.svg';
import Arrow from '../../assets/icons/Arrow.svg';
import FilterTask from '../../assets/icons/FilterTask.svg';
import RightArrow from '../../assets/icons/RightArrow.svg';
import CheckinClock from '../../assets/icons/CheckinClock.svg';
import CheckoutClock from '../../assets/icons/CheckoutClock.svg';
import TotalHour from '../../assets/icons/TotalHour';
import CircularProgressBar from '../loader/CircularProgressBar';
// import TaskCard from '../loader/TaskCard';

const { width: screenWidth } = Dimensions.get('window');
const maxWidth = screenWidth - 32;

export default function HomePage() {
  const [activeScreen, setActiveScreen] = useState('home');
  const [showTaskFilter, setShowTaskFilter] = useState(false);
  const [activeTaskTab, setActiveTaskTab] = useState('today');
  const [showProjectDropdown, setShowProjectDropdown] = useState(false);
  const [showPriorityDropdown, setShowPriorityDropdown] = useState(false);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [selectedProject, setSelectedProject] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const priorityOptions = ['Low', 'Medium', 'High', 'Urgent'];
  const statusOptions = ['To Do', 'In Progress', 'Done', 'Cancelled'];

  const buttonList = [
    'Expense',
    'Holiday',
    'Orders',
    'Timesheet',
    'Attend Req',
    'Leave',
    'Attendance',
    'Visit',
    'Issue',
    'Shift Req',
    'Payroll',
    'Transaction',
    'Payment',
    'Quotation',
    'Location',
  ];

  const renderHomeContent = () => (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Greeting Card */}
      <View style={styles.greetingCard}>
        <View style={styles.greetingContent}>
          <View style={styles.greetingTextContainer}>
            <Text style={styles.greetingTitle}>Hello, Pratul</Text>
            <Text style={styles.greetingSubtitle}>Have a Nice day!</Text>
            <Text style={styles.greetingDescription}>
              You haven't checked in today.
            </Text>

            <TouchableOpacity style={styles.checkInButton}>
              <LinearGradient
                colors={[
                  '#DBE3FF',
                  '#EBE8E3',
                  'rgba(255,153,216,0.2)',
                  'rgba(225,231,255,0.6)',
                ]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.checkInGradient}
              >
                <Text style={styles.checkInButtonText}>Check In</Text>
                <RightArrow name="right-arrow" size={16} color="#7C3AED" />
              </LinearGradient>
            </TouchableOpacity>
          </View>
          <View style={styles.profileImageContainer}>
            <View style={styles.profileImage}>
              <Text style={styles.profileEmoji}>👤</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.taskHeader}>
        <Text style={styles.taskTitleBlue}>Your Task</Text>
        <TouchableOpacity onPress={() => setActiveScreen('tasks')}>
          <Text style={styles.viewAllText}>View All</Text>
        </TouchableOpacity>
      </View>

      {/* Horizontal scrolling task cards */}
      <View style={{ width: '100%', height: 169, marginBottom: 20 }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.taskScrollContainer}
          style={{ flex: 1 }}
        >
          {/* <TaskCard title={'hello'} pendingTasks={50} progress={30} /> */}
          {/* Purple Task Card */}
          <View style={[styles.taskCard, { backgroundColor: '#7C3AED' }]}>
            <Text style={styles.taskCardTitle}>Website Design</Text>
            <Text style={styles.taskCardSubtitle}>10 Task pending</Text>

            <View style={styles.avatarContainer}>
              <View style={[styles.avatar, { backgroundColor: '#F59E0B' }]}>
                <Text style={styles.avatarText}>👤</Text>
              </View>
              <View style={[styles.avatar, { backgroundColor: '#EF4444' }]}>
                <Text style={styles.avatarText}>👤</Text>
              </View>
              <View style={[styles.avatar, { backgroundColor: '#8B5CF6' }]}>
                <Text style={styles.avatarText}>👤</Text>
              </View>
              <View style={styles.avatarMore}>
                <Text style={styles.avatarMoreText}>2+</Text>
              </View>
            </View>

            <View style={styles.progressContainer}>
              <Text style={styles.progressLabel}>Progress</Text>
              <Text style={styles.progressPercent}>60%</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={styles.progressFill} />
            </View>
          </View>

          {/* Blue Cross-shaped Task Card */}
          <View style={styles.crossCardContainer}>
            {/* Main card body */}
            <View
              style={[
                styles.taskCard,
                { backgroundColor: '#3DD5FF', position: 'relative' },
              ]}
            >
              <Text style={styles.taskCardTitle}>Mobile App</Text>
              <Text style={styles.taskCardSubtitle}>8 Task pending</Text>

              <View style={styles.avatarContainer}>
                <View style={[styles.avatar, { backgroundColor: '#10B981' }]}>
                  <Text style={styles.avatarText}>👤</Text>
                </View>
                <View style={[styles.avatar, { backgroundColor: '#F59E0B' }]}>
                  <Text style={styles.avatarText}>👤</Text>
                </View>
                <View style={[styles.avatar, { backgroundColor: '#EF4444' }]}>
                  <Text style={styles.avatarText}>👤</Text>
                </View>
                <View style={styles.avatarMore}>
                  <Text style={styles.avatarMoreText}>3+</Text>
                </View>
              </View>

              <View style={styles.progressContainer}>
                <Text style={styles.progressLabel}>Progress</Text>
                <Text style={styles.progressPercent}>75%</Text>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: '75%' }]} />
              </View>
            </View>

            {/* Cross extensions */}
            <View style={[styles.crossExtension, styles.crossTop]} />
            <View style={[styles.crossExtension, styles.crossRight]} />
            <View style={[styles.crossExtension, styles.crossBottom]} />
            <View style={[styles.crossExtension, styles.crossLeft]} />
          </View>
        </ScrollView>
      </View>

      <View style={[styles.card, { maxWidth }]}>
        <Text style={[styles.title, { marginBottom: 20, textAlign: 'left' }]}>
          What would you like to do?
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollableGrid}
        >
          <View style={styles.buttonGrid}>
            {Array.from({ length: 5 }, (_, rowIndex) => (
              <View key={rowIndex} style={styles.buttonRow}>
                {buttonList
                  .slice(rowIndex * 3, (rowIndex + 1) * 3)
                  .map((item, colIndex) =>
                    item ? (
                      <TouchableOpacity
                        key={`${rowIndex}-${colIndex}`}
                        style={styles.gridActionCard}
                      >
                        <View style={styles.gridActionIcon}>
                          <Text style={styles.iconText}>
                            {item === 'Expense'
                              ? '💰'
                              : item === 'Holiday'
                              ? '🏖️'
                              : item === 'Orders'
                              ? '📋'
                              : item === 'Timesheet'
                              ? '📊'
                              : item === 'Attend Req'
                              ? '✋'
                              : item === 'Leave'
                              ? '🏖️'
                              : item === 'Attendance'
                              ? '📅'
                              : item === 'Visit'
                              ? '🏢'
                              : item === 'Issue'
                              ? '⚠️'
                              : item === 'Shift Req'
                              ? '🔄'
                              : item === 'Payroll'
                              ? '💰'
                              : item === 'Transaction'
                              ? '💳'
                              : item === 'Payment'
                              ? '💰'
                              : item === 'Quotation'
                              ? '📝'
                              : item === 'Location'
                              ? '📍'
                              : '📋'}
                          </Text>
                        </View>
                        <Text style={styles.gridActionLabel}>{item}</Text>
                      </TouchableOpacity>
                    ) : null,
                  )}
              </View>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Attendance Details */}
      <View style={[{ marginTop: 24, maxWidth }, styles.centerContainer]}>
        <Text style={styles.attendanceTitle}>Attendance Details</Text>

        {/* Top Cards Row with exact positioning */}
        <View style={styles.topCardsRow}>
          <View style={styles.topCard}>
            <View style={styles.topCardIcon}>
              {/* <Text style={styles.topCardEmoji}>🕖</Text> */}
              <CheckinClock name="arrow-back" size={24} />
            </View>
            <Text style={styles.topCardTime}>07:30</Text>
            <Text style={styles.topCardLabel}>Check-In</Text>
          </View>

          <View style={styles.topCard}>
            <View style={styles.topCardIcon}>
              {/* <Text style={styles.topCardEmoji}>🕕</Text> */}
              <CheckoutClock name="arrow-back" size={24} />
            </View>
            <Text style={styles.topCardTime}>--:--</Text>
            <Text style={styles.topCardLabel}>Check-Out</Text>
          </View>

          <View style={styles.topCardLast}>
            <View style={styles.topCardIcon}>
              {/* <Text style={styles.topCardEmoji}>⏰</Text> */}
              <TotalHour name="arrow-back" size={24} />
            </View>
            <Text style={styles.topCardTime}>--:--</Text>
            <Text style={styles.topCardLabel}>Total Hours</Text>
          </View>
        </View>

        <View style={styles.attendanceCard}>
          {/* Date Section */}
          <View style={styles.dateSection}>
            <Text style={styles.dateNumber}>
              26<Text style={styles.dateSuffix}>th</Text>
            </Text>
            <View style={styles.DateMonthText}>
              <Text style={styles.dayText}>Friday</Text>
              <Text style={styles.monthText}>July 2025</Text>
            </View>
          </View>

          {/* Week Status */}
          <View style={styles.weekSection}>
            <Text style={styles.weekTitle}>This week status</Text>
            <View style={styles.weekDays}>
              {['M', 'T', 'W', 'Th', 'F'].map((day, index) => (
                <View key={day} style={styles.dayContainer}>
                  <Text style={styles.dayLabel}>{day}</Text>
                  <View
                    style={[
                      styles.dayCircle,
                      index === 2
                        ? styles.absentDay
                        : index === 4
                        ? styles.todayDay
                        : styles.presentDay,
                    ]}
                  >
                    {index === 2 && <Text style={styles.dayCircleText}>A</Text>}
                    {index !== 2 && index !== 4 && (
                      <Text style={styles.checkMark}>✓</Text>
                    )}
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Statistics */}
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <View style={styles.circularProgress}>
              {/* <Text style={styles.statNumber}>
                85<Text style={styles.percentSign}>%</Text>
              </Text> */}
              <CircularProgressBar progress={80} />
            </View>
            <Text style={styles.statLabel}>Attendance</Text>
          </View>
          <View style={styles.statItem}>
            <View style={[styles.circularProgress, styles.leaveProgress]}>
              {/* <Text style={styles.statNumber}>
                03<Text style={styles.percentSign}>%</Text>
              </Text> */}
              <CircularProgressBar progress={70} />
            </View>
            <Text style={styles.statLabel}>Leave Taken</Text>
          </View>
          <View style={styles.statItem}>
            <View style={[styles.circularProgress, styles.ongoingProgress]}>
              {/* <Text style={styles.statNumber}>
                23<Text style={styles.percentSign}>%</Text>
              </Text> */}
              <CircularProgressBar progress={65} />
            </View>
            <Text style={styles.statLabel}>Ongoing Days</Text>
          </View>
        </View>
      </View>

      {/* Additional Cards Section */}
      <View style={styles.additionalCardsContainer}>
        {/* Pending requests */}
        <View style={styles.additionalCardHeader}>
          <Text style={styles.additionalCardTitle}>Pending requests</Text>
        </View>
        <View style={styles.additionalCard}>
          <View style={styles.additionalCardContent}>
            <Text style={styles.noDataText}>No Data Available</Text>
          </View>
        </View>

        {/* Leave Balance */}
        <View style={styles.additionalCardHeader}>
          <Text style={styles.additionalCardTitle}>Leave Balance</Text>
        </View>
        <View style={styles.additionalCard}>
          <View style={styles.additionalCardContent}>
            <Text style={styles.noDataText}>No Data Available</Text>
          </View>
        </View>

        {/* Salary Details */}
        <View style={styles.additionalCardHeader}>
          <Text style={styles.additionalCardTitle}>Salary Details</Text>
          <TouchableOpacity onPress={() => setActiveScreen('payroll')}>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.additionalCard}>
          <View style={styles.additionalCardContent}>
            <Text style={styles.noDataText}>No Data Available</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );

  const renderManagerView = () => (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.managerHeader}>
        <TouchableOpacity
          onPress={() => setActiveScreen('home')}
          style={styles.backRow} // 👈 add this
        >
          <Arrow name="arrow-back" size={24} color="#000" />
          <Text style={styles.backArrow}>Manager View</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.managerGrid}>
        <View style={styles.managerCard}>
          <Text style={[styles.managerCount, { color: '#16a34a' }]}>48</Text>
          <Text style={styles.managerLabel}>Clock In</Text>
        </View>
        <View style={styles.managerCard}>
          <Text style={[styles.managerCount, { color: '#db2777' }]}>10</Text>
          <Text style={styles.managerLabel}>Clock Out</Text>
        </View>
        <View style={styles.managerCard}>
          <Text style={[styles.managerCount, { color: '#ca8a04' }]}>7</Text>
          <Text style={styles.managerLabel}>Not Clock in</Text>
        </View>
        <View style={styles.managerCard}>
          <Text style={[styles.managerCount, { color: '#dc2626' }]}>10</Text>
          <Text style={styles.managerLabel}>On Leave</Text>
        </View>
        <View style={styles.managerCard}>
          <Text style={[styles.managerCount, { color: '#f472b6' }]}>13</Text>
          <Text style={styles.managerLabel}>Approval</Text>
        </View>
        <View style={styles.managerCard}>
          <Text style={[styles.managerCount, { color: '#2563eb' }]}>40</Text>
          <Text style={styles.managerLabel}>Tasks</Text>
        </View>
      </View>

      <View style={styles.approvalSection}>
        <View style={styles.approvalHeader}>
          <Text style={styles.approvalTitle}>Approval Requests</Text>
          <TouchableOpacity>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.approvalCard}>
          <Text style={styles.noDataText}>No Workflow Requests Found!</Text>
        </View>
      </View>
    </ScrollView>
  );

  const renderPayroll = () => (
    <View style={{ flex: 1, backgroundColor: '#F3F4F6' }}>
      {/* Header */}
      <View style={styles.payrollHeader}>
        <TouchableOpacity onPress={() => setActiveScreen('home')}>
          <Arrow name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.payrollTitle}>Payroll</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Content */}
      <View style={styles.payrollContent}>
        {/* Year and Month Dropdowns */}
        <View style={styles.dropdownRow}>
          <View style={styles.dropdownContainer}>
            <Text style={styles.dropdownLabel}>Year</Text>
            <View style={styles.dropdown}>
              <Text style={[styles.dropdownText, { color: '#7C3AED' }]}>
                2025
              </Text>
              <Downarrow name="chevron-down" size={16} color="#7C3AED" />
            </View>
          </View>

          <View style={styles.dropdownContainer}>
            <Text style={styles.dropdownLabel}>Month</Text>
            <View style={styles.dropdown}>
              <Text style={[styles.dropdownText, { color: '#7C3AED' }]}>
                July
              </Text>
              <Downarrow name="chevron-down" size={16} color="#7C3AED" />
            </View>
          </View>
        </View>

        {/* No Data Card */}
        <View style={styles.payrollCard}>
          <Text style={styles.noDataText}>No Data Available</Text>
        </View>
      </View>
    </View>
  );

  const renderNotification = () => (
    <View style={{ flex: 1, padding: 16, backgroundColor: '#F9FAFB' }}>
      {/* <View style={styles.taskHeader}>
        <Text style={styles.title}>Notifications</Text>
      </View> */}
      <View style={styles.managerHeader}>
        <TouchableOpacity
          onPress={() => setActiveScreen('home')}
          style={styles.backRow}
        >
          <Arrow name="arrow-back" size={24} color="#000" />
          <Text style={styles.backArrow}>Notifications</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.card}>
        <Text style={{ color: '#9CA3AF', textAlign: 'center' }}>
          No new notifications
        </Text>
      </View>
    </View>
  );

  const renderTasks = () => (
    <View style={{ flex: 1, backgroundColor: '#F5F5F5' }}>
      {/* Header */}
      <View style={styles.taskScreenHeader}>
        <View style={styles.taskHeaderRow}>
          <TouchableOpacity
            onPress={() => setActiveScreen('home')}
            style={styles.backButton}
          >
            <Arrow name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.taskScreenTitle}>My Tasks</Text>
          <TouchableOpacity onPress={() => setShowTaskFilter(true)}>
            <View style={styles.filterModalTitleContainer}>
              <FilterTask width={24} height={24} />
              {/* <Text style={styles.filterModalTitle}>Filter Tasks</Text> */}
            </View>
          </TouchableOpacity>
        </View>

        {/* Tab Buttons */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTaskTab === 'today' && styles.activeTabButton,
            ]}
            onPress={() => setActiveTaskTab('today')}
          >
            <Text
              style={[
                styles.tabButtonText,
                activeTaskTab === 'today' && styles.activeTabButtonText,
              ]}
            >
              Today's Tasks
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTaskTab === 'all' && styles.activeTabButton,
            ]}
            onPress={() => setActiveTaskTab('all')}
          >
            <Text
              style={[
                styles.tabButtonText,
                activeTaskTab === 'all' && styles.activeTabButtonText,
              ]}
            >
              All Tasks
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTaskTab === 'created' && styles.activeTabButton,
            ]}
            onPress={() => setActiveTaskTab('created')}
          >
            <Text
              style={[
                styles.tabButtonText,
                activeTaskTab === 'created' && styles.activeTabButtonText,
              ]}
            >
              Created by Me
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content Area - Show card based on active tab */}
      <View style={styles.taskContent}>
        {activeTaskTab === 'today' && (
          <View style={styles.taskCard}>
            <Text style={styles.noTaskText}>No Task Found in Todays Task </Text>
          </View>
        )}

        {activeTaskTab === 'all' && (
          <View style={styles.taskCard}>
            <Text style={styles.noTaskText}>No Task Found All Task </Text>
          </View>
        )}

        {activeTaskTab === 'created' && (
          <View style={styles.taskCard}>
            <Text style={styles.noTaskText}>No Task Found Created By Me </Text>
          </View>
        )}
      </View>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.floatingButton}>
        <Text style={styles.floatingButtonText}>+</Text>
      </TouchableOpacity>

      {/* Filter Modal */}
      <Modal visible={showTaskFilter} transparent animationType="slide">
        <View style={styles.filterModalOverlay}>
          <View style={styles.filterModalContent}>
            <Text style={styles.filterModalTitle}>Filter Tasks</Text>
            {/* Project Dropdown */}
            <TouchableOpacity
              style={styles.filterDropdown}
              onPress={() => {
                setShowProjectDropdown(!showProjectDropdown);
                setShowPriorityDropdown(false);
                setShowStatusDropdown(false);
              }}
            >
              <View style={styles.dropdownRow}>
                <Text style={styles.dropdownIcon}></Text>
                <Text style={styles.dropdownText}>
                  {selectedProject || 'Project'}
                </Text>
                {/* <Text style={styles.dropdownArrow}>▼</Text> */}
                <Downarrow name="chevron-down" size={16} color="#7C3AED" />
              </View>
            </TouchableOpacity>

            {showProjectDropdown && (
              <View style={styles.dropdownOptions}>
                <Text style={styles.noOptionText}>No Project Available</Text>
              </View>
            )}

            {/* Priority Dropdown */}
            <TouchableOpacity
              style={styles.filterDropdown}
              onPress={() => {
                setShowPriorityDropdown(!showPriorityDropdown);
                setShowProjectDropdown(false);
                setShowStatusDropdown(false);
              }}
            >
              <View style={styles.dropdownRow}>
                <Text style={styles.dropdownIcon}></Text>
                <Text style={styles.dropdownText}>
                  {selectedPriority || 'Priority'}
                </Text>
                {/* <Text style={styles.dropdownArrow}>▼</Text> */}
                <Downarrow name="chevron-down" size={16} color="#7C3AED" />
              </View>
            </TouchableOpacity>

            {showPriorityDropdown && (
              <View style={styles.dropdownOptions}>
                {priorityOptions.map((priority, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.dropdownOption}
                    onPress={() => {
                      setSelectedPriority(priority);
                      setShowPriorityDropdown(false);
                    }}
                  >
                    <Text style={styles.dropdownOptionText}>{priority}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* Status Dropdown */}
            <TouchableOpacity
              style={styles.filterDropdown}
              onPress={() => {
                setShowStatusDropdown(!showStatusDropdown);
                setShowProjectDropdown(false);
                setShowPriorityDropdown(false);
              }}
            >
              <View style={styles.dropdownRow}>
                <Text style={styles.dropdownIcon}></Text>
                <Text style={styles.dropdownText}>
                  {selectedStatus || 'Status'}
                </Text>
                {/* <Text style={styles.dropdownArrow}>▼</Text> */}
                <Downarrow name="chevron-down" size={16} color="#7C3AED" />
              </View>
            </TouchableOpacity>

            {showStatusDropdown && (
              <View style={styles.dropdownOptions}>
                {statusOptions.map((status, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.dropdownOption}
                    onPress={() => {
                      setSelectedStatus(status);
                      setShowStatusDropdown(false);
                    }}
                  >
                    <Text style={styles.dropdownOptionText}>{status}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* Action Buttons */}
            <View style={styles.filterButtonRow}>
              <TouchableOpacity
                style={styles.clearButton}
                onPress={() => {
                  setSelectedProject('');
                  setSelectedPriority('');
                  setSelectedStatus('');
                  setShowProjectDropdown(false);
                  setShowPriorityDropdown(false);
                  setShowStatusDropdown(false);
                }}
              >
                <Text style={styles.clearButtonText}>Clear</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.applyButton}
                onPress={() => {
                  setShowTaskFilter(false);
                  setShowProjectDropdown(false);
                  setShowPriorityDropdown(false);
                  setShowStatusDropdown(false);
                }}
              >
                <Text style={styles.applyButtonText}>Apply</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* Header - Only for Home */}
      {activeScreen === 'home' && (
        <View style={styles.headerContainer}>
          <Text style={styles.appTitle}>Application</Text>
          <View style={styles.iconWrapper}>
            <TouchableOpacity
              onPress={() => setActiveScreen('manager')}
              style={{ marginRight: 16 }}
            >
              <ManagerViewIcon width={24} height={24} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setActiveScreen('notification')}>
              <NotificationIcon width={24} height={24} />
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Screen content */}
      {activeScreen === 'manager' && renderManagerView()}
      {activeScreen === 'notification' && renderNotification()}
      {activeScreen === 'payroll' && renderPayroll()}
      {activeScreen === 'home' && renderHomeContent()}
      {activeScreen === 'tasks' && renderTasks()}
    </View>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
// backgroundColor:'red'
  },
  headerContainer: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  appTitle: {
    fontSize: 20,
    fontWeight: '600',
    fontFamily: 'Poppins',
  },
  iconWrapper: {
    flexDirection: 'row',
  },

  // Greeting Card - White BG and dark text for readability
  greetingCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    height: 180,
    width: '100%',
    maxWidth: maxWidth,
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
//     width: 346,
// height: 162,



  },
  greetingContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  greetingTextContainer: {
    flex: 1,
  },
  greetingTitle: {
    color: '#000',
    fontSize: 22,
    fontWeight: '500',
    fontFamily: 'Poppins',
  },
  greetingSubtitle: {
    color: '#EE0066',
    fontSize: 16,
    marginTop: 4,
    fontFamily: 'Poppins',
  },
  greetingDescription: {
    color: '#666',
    marginTop: 8,
    fontFamily: 'Poppins',
  },

  // Updated Check In button styles only
  checkInButton: {
    marginTop: 12,
    marginBottom: 12,
    width: 286,
    height: 36,
    borderRadius: 20,
    borderWidth: 0.3,
    borderColor: '#00000033',
    overflow: 'hidden',
    alignSelf: 'center', // center horizontally
  },
  checkInGradient: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    paddingHorizontal: 12,
  },
  checkInButtonText: {
    color: '#000',
    fontWeight: '600',
    fontFamily: 'Poppins',
    fontSize: 16,
  },
  arrowIcon: {
    marginLeft: 8,
  },

  profileImageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 16,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileEmoji: {
    fontSize: 22,
  },

  // Updated Attendance Details Styles
  centerContainer: {
    alignSelf: 'center',
  },

  // Updated title styling
  attendanceTitle: {
    width: 155,
    height: 24,
    fontSize: 18,
    fontWeight: '600',
    fontFamily: 'Poppins',
    textAlign: 'center',
    marginBottom: 16,
    color: '#000',
  },

  // Updated top cards row
  topCardsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 16,
    paddingHorizontal: 38,
    // Starting from left: 38px as specified
  },

  // Updated individual card styles with exact specifications
  topCard: {
    width: 100,
    height: 100,
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 0.7,
    borderColor: '#B9B9B9',
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11, // This gives us the spacing: 149-38-100=11, 261-149-100=12 (approximately 11-12px)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },

  // Last card (Total Hours) - no margin right
  topCardLast: {
    width: 100,
    height: 100,
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 0.7,
    borderColor: '#B9B9B9',
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },

  topCardIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#f8f9ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  topCardEmoji: {
    fontSize: 12,
  },
  topCardTime: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  topCardLabel: {
    fontSize: 10,
    color: '#6b7280',
    textAlign: 'center',
  },

  attendanceCard: {
    backgroundColor: '#FFFFFF',
    elevation: 4,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  dateSection: {
    alignItems: 'center',
    marginBottom: 24,
    flexDirection: 'row',
    //   justifyContent: 'center',
    gap: 15,
  },
  dateNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#6366f1',
    lineHeight: 56,
    alignItems: 'flex-start',
  },
  dateSuffix: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6366f1',
  },
  dayText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginTop: 4,
  },
  DateMonthText: {
    width: 100,
  },
  monthText: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 2,
  },
  weekSection: {
    alignItems: 'flex-right',
  },
  weekTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  weekDays: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    maxWidth: 200,
  },
  dayContainer: {
    alignItems: 'center',
  },
  dayLabel: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
    fontWeight: '500',
  },
  dayCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  presentDay: {
    backgroundColor: '#6366f1',
  },
  absentDay: {
    backgroundColor: '#ef4444',
  },
  todayDay: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#ef4444',
  },
  dayCircleText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  checkMark: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  statsCard: {
    backgroundColor: 'white',
    elevation: 4,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'center',

//     width: 323,
// height: 145,

  },
  statItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  circularProgress: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    position: 'relative',
  },
  leaveProgress: {
    backgroundColor: '#ddd6fe',
  },
  ongoingProgress: {
    backgroundColor: '#c7d2fe',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6366f1',
  },
  percentSign: {
    fontSize: 12,
    fontWeight: '600',
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
    fontWeight: '500',
  },

  // Task Section Styles
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 16,
  },
  taskTitleBlue: {
    fontSize: 18,
    fontWeight: '600',
    fontFamily: 'Poppins',
    color: '#000',
  },
  taskScrollContainer: {
    paddingRight: 16,
  },
  taskCard: {
    width: 227,
    height: 149,
    borderRadius: 14,
    padding: 16,
    marginRight: 16,
    justifyContent: 'space-between',
  },
  taskCardTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Poppins',
  },
  taskCardSubtitle: {
    color: '#fff',
    fontSize: 12,
    fontFamily: 'Poppins',
    opacity: 0.8,
    marginTop: 4,
  },
  avatarContainer: {
    flexDirection: 'row',
    marginTop: 12,
    marginBottom: 12,
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 4,
  },
  avatarText: {
    fontSize: 12,
  },
  avatarMore: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarMoreText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressLabel: {
    color: '#fff',
    fontSize: 12,
    fontFamily: 'Poppins',
  },
  progressPercent: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'Poppins',
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 2,
  },
  progressFill: {
    height: 4,
    backgroundColor: '#fff',
    borderRadius: 2,
    width: '60%',
  },
  crossCardContainer: {
    position: 'relative',
    width: 227,
    height: 149,
    marginRight: 16,
  },
  crossExtension: {
    backgroundColor: '#3DD5FF',
    position: 'absolute',
  },
  crossTop: {
    width: 40,
    height: 20,
    top: -20,
    left: '50%',
    marginLeft: -20,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  crossRight: {
    width: 20,
    height: 40,
    right: -20,
    top: '50%',
    marginTop: -20,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },
  crossBottom: {
    width: 40,
    height: 20,
    bottom: -20,
    left: '50%',
    marginLeft: -20,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  crossLeft: {
    width: 20,
    height: 40,
    left: -20,
    top: '50%',
    marginTop: -20,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
  },

  // Manager view
  managerHeader: {
    padding: 16,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backArrow: {
    fontSize: 16,
    color: '#000',
    fontFamily: 'Poppins',
    marginLeft: 8,
  },
  managerGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
  },
  managerCard: {
    width: '45%',
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    marginRight: 20,
  },
  managerCount: {
    fontSize: 20,
    fontWeight: '700',
    fontFamily: 'Poppins',
  },
  managerLabel: {
    fontSize: 14,
    color: '#6B7280',
    fontFamily: 'Poppins',
  },
  approvalSection: {
    padding: 16,
  },
  approvalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  approvalTitle: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Poppins',
  },
  viewAllText: {
    fontSize: 14,
    color: '#000',
    fontFamily: 'Poppins',
  },
  approvalCard: {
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
    color: '#9CA3AF',
    fontFamily: 'Poppins',
  },

  // Notification
  title: {
    fontSize: 18,
    fontWeight: '600',
    fontFamily: 'Poppins',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  // Button Grid Styles
  scrollableGrid: {
    paddingRight: 16,
  },
  buttonGrid: {
    flexDirection: 'column',
    height: 556,
  },
  buttonRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  gridActionCard: {
    width: 158,
    height: 104,
    backgroundColor: '#F8F9FA',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  gridActionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  iconText: {
    fontSize: 20,
  },
  gridActionLabel: {
    fontSize: 12,
    fontWeight: '500',
    fontFamily: 'Poppins',
    color: '#4B5563',
    textAlign: 'center',
  },

  // Additional Cards Section
  additionalCardsContainer: {
    marginTop: 24,
    alignSelf: 'stretch',
    paddingHorizontal: 16,

  },
  additionalCard: {
    width: '100%',
    height: 140,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 4,
    justifyContent: 'center',
    alignItems: 'center',

//     width: 323,
// height: 159,


  },
  additionalCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  additionalCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Poppins',
    color: '#000',
  },

  // Payroll Screen Styles
  payrollHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  payrollTitle: {
    fontSize: 18,
    fontWeight: '600',
    fontFamily: 'Poppins',
    color: '#000',
  },
  payrollContent: {
    flex: 1,
    padding: 16,
  },
  dropdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  dropdownContainer: {
    flex: 1,
    marginHorizontal: 8,
  },
  dropdownLabel: {
    fontSize: 14,
    color: '#6B7280',
    fontFamily: 'Poppins',
    marginBottom: 8,
  },
  dropdown: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownText: {
    fontSize: 16,
    fontFamily: 'Poppins',
    color: '#000',
  },
  payrollCard: {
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
    marginTop: 20,
  },
  outlineButton: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
    marginRight: 8,
  },
  poppinsText: {
    fontFamily: 'Poppins',
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    margin: 20,
    width: '90%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 16,
    fontSize: 16,
    fontFamily: 'Poppins',
    backgroundColor: '#F9FAFB',
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginHorizontal: 8,
  },
  notificationButton: {
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  managerButton: {
    backgroundColor: '#7C3AED',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Poppins',
    fontWeight: '600',
  },
  // Task Screen Styles
  taskScreenHeader: {
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  taskHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  taskScreenTitle: {
    fontSize: 18,
    fontWeight: '600',
    fontFamily: 'Poppins',
    color: '#000',
  },
  backButton: {
    padding: 8,
  },
  filterIcon: {
    padding: 8,
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTabButton: {
    borderBottomColor: '#7C3AED',
  },
  tabButtonText: {
    fontSize: 14,
    fontFamily: 'Poppins',
    color: '#6B7280',
  },
  activeTabButtonText: {
    color: '#7C3AED',
    fontWeight: '600',
  },
  taskContent: {
    flex: 1,
    paddingHorizontal: 16,
    width: '100%',
    padding: 10,
  },
  taskCard: {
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
  noTaskText: {
    color: '#9CA3AF',
    fontFamily: 'Poppins',
  },
  floatingButton: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#7C3AED',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  floatingButtonText: {
    fontSize: 24,
    color: '#FFFFFF',
    lineHeight: 28,
  },
  filterModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  filterModalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 24,
  },
  filterModalTitle: {
    fontSize: 18,
    fontWeight: '600',
    fontFamily: 'Poppins',
    color: '#000',
    marginBottom: 24,
    textAlign: 'center',
  },
  filterDropdown: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  dropdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dropdownIcon: {
    marginRight: 8,
    fontSize: 16,
  },
  dropdownText: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Poppins',
    color: '#000',
  },
  dropdownArrow: {
    fontSize: 12,
    color: '#6B7280',
  },
  dropdownOptions: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginTop: -8,
    marginBottom: 16,
  },
  dropdownOption: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  dropdownOptionText: {
    fontSize: 16,
    fontFamily: 'Poppins',
    color: '#000',
  },
  noOptionText: {
    padding: 12,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  filterButtonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  clearButton: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    alignItems: 'center',
    marginRight: 8,
  },
  clearButtonText: {
    fontSize: 16,
    fontFamily: 'Poppins',
    color: '#374151',
    fontWeight: '600',
  },
  applyButton: {
    flex: 1,
    padding: 16,
    backgroundColor: '#7C3AED',
    borderRadius: 8,
    alignItems: 'center',
  },
  applyButtonText: {
    fontSize: 16,
    fontFamily: 'Poppins',
    color: '#FFFFFF',
    fontWeight: '600',
  },
  filterModalTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  filterModalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});

