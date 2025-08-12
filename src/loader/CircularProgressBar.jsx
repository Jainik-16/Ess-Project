import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Svg, Circle, Text } from 'react-native-svg';

const CircularProgressBar = ({ progress }) => {
  // Ensure progress is within 0-100 range
  const clampedProgress = Math.max(0, Math.min(100, progress));

  // Calculate the stroke dash offset for the progress
  const circumference = 2 * Math.PI * 50; // Radius is 50
  const strokeDashoffset = circumference - (clampedProgress / 100) * circumference;

  return (
    <View style={styles.container}>
      <Svg width="120" height="120">
        {/* Background circle */}
        <Circle
          cx="60"
          cy="60"
          r="50"
          stroke="#E0E0E0"
          strokeWidth="10"
          fill="transparent"
        />

        {/* Progress circle */}
        <Circle
          cx="60"
          cy="60"
          r="50"
          stroke="#8E54E9" // Purple color
          strokeWidth="10"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="transparent"
        />

        {/* Center text */}
        <Text
          x="60"
          y="65"
          fontSize="24"
          fontWeight="bold"
          fill="#333"
          textAnchor="middle"
          alignmentBaseline="central"
        >
          {`${clampedProgress}%`}
        </Text>
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default CircularProgressBar;