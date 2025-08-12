import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { ProgressBar } from 'react-native-paper'; // For the progress bar

const TaskCard = ({ title, pendingTasks, progress, avatars }) => {
  return (
    <View style={styles.card}>
      {/* Header Section */}
      {/* <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{pendingTasks} task{pendingTasks > 1 ? 's' : ''} pending</Text>
      </View> */}

      {/* Avatar Section */}
      {/* <View style={styles.avatarSection}>
        {avatars?.slice(0, 3).map((avatar, index) => (
          <Image
            key={index}
            source={{ uri: avatar }}
            style={styles.avatar}
          />
        ))}
        {avatars.length > 3 && (
          <View style={[styles.avatar, styles.additionalAvatar]}>
            <Text style={styles.additionalAvatarText}>+{avatars.length - 3}</Text>
          </View>
        )}
      </View> */}

      {/* Progress Section */}
      {/* <View style={styles.progressSection}>
        <Text style={styles.progressLabel}>Progress</Text>
        <ProgressBar
          progress={progress / 100}
          color="#FFC107" // Orange color
          style={styles.progressBar}
        />
        <Text style={styles.progressPercentage}>{progress}%</Text>
      </View> */}
          <Text>Hello World</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#6A50EC', // Purple color
    borderRadius: 16,
    padding: 16,
    marginVertical: 8,
    elevation: 4, // Shadow on Android
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.8,
  },
  avatarSection: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#fff',
  },
  additionalAvatar: {
    backgroundColor: '#FFC107', // Orange color
    justifyContent: 'center',
    alignItems: 'center',
  },
  additionalAvatarText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  progressSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressLabel: {
    fontSize: 14,
    color: '#fff',
    marginRight: 8,
  },
  progressBar: {
    flex: 1,
    height: 8,
    marginRight: 8,
  },
  progressPercentage: {
    fontSize: 14,
    color: '#fff',
  },
});

export default TaskCard;
