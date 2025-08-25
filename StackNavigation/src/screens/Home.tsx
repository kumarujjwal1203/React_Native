import { Pressable, StyleSheet, Text, View, TextInput } from 'react-native';
import React, { useState } from 'react';

const Home = ({ navigation }) => {
  const [text, setText] = useState('');
  const [submittedtext, setSubmittedText] = useState('');

  const handler = () => {
    setSubmittedText(text);
    setText('');
  };
  return (
    <View style={styles.body}>
      <Text style={styles.text1}>Home</Text>

      <TextInput
        placeholder="Enter your name and press on Submiit button"
        style={styles.input1}
        value={text}
        onChangeText={setText}
      />

      <Pressable style={styles.container} onPress={handler}>
        <Text style={styles.text2}>Submit</Text>
      </Pressable>
      {submittedtext ? submittedtext : null}

      <Pressable
        style={styles.container}
        onPress={() => navigation.navigate('Profile', { id: submittedtext })}
      >
        <Text style={styles.text2}>Press to redirect to Profile Page</Text>
      </Pressable>
    </View>
  );
};

export default Home;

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
    padding: 20,
  },
  input1: {
    width: '100%',
    padding: 15,
    borderWidth: 2,
    borderRadius: 50,
    paddingVertical: 10,
    marginTop: 20,
  },
});
