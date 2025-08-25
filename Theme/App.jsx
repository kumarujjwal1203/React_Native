import { StyleSheet, SafeAreaView, Text, useColorScheme } from 'react-native';
import React from 'react';

const App = () => {
  const Theme = useColorScheme();
  const isDarkMode = Theme === 'dark';

  const backgroundColor = isDarkMode ? 'black' : 'white';
  const textColor = isDarkMode ? 'green' : 'cyan';
  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: backgroundColor }]}
    >
      <Text style={[styles.text, { color: textColor }]}>App</Text>
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
