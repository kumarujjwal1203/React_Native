import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const LowStock = () => {
  return (
    <View style={styles.headingContainer}>
      <Text style={styles.headingText}>Items</Text>
      <Text style={styles.headingText}>Quantity</Text>
    </View>
  );
};

export default LowStock;

const styles = StyleSheet.create({
  headingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  headingText: {
    fontWeight: '500',
    fontSize: 17,
  },
});
