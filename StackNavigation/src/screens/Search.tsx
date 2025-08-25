import { Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';

const Search = ({ route }) => {
  const { id } = route.params;
  return (
    <View style={styles.body}>
      <Text style={styles.text1}>Welcome: {id}</Text>
      <Pressable style={styles.container}>
        <Text style={styles.text2}>Kindly Search</Text>
      </Pressable>
    </View>
  );
};

export default Search;

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    borderWidth: 3,
    borderRadius: 50,
    paddingHorizontal: 10,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EAF0CE',
    borderColor: 'black',
    borderLeftColor: '#58FCEC',
    borderRightColor: '#58FCEC',
  },
  text1: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  text2: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  body: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
});
