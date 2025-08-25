import { StyleSheet, Text, View, TextInput, Pressable } from 'react-native';
import React, { useState } from 'react';

const App = () => {
  const [text, setText] = useState('');
  const [submittedtext, setSubmittedText] = useState('');

  const handle = () => {
    setSubmittedText(text);
    setText('');
  };
  return (
    <View style={styles.body}>
      <Text style={styles.container}>Apka Swagat h iss App me....</Text>
      <TextInput
        placeholder="Enter the text..."
        style={styles.input1}
        value={text}
        onChangeText={setText}
      />
      <Pressable style={styles.button} onPress={handle}>
        <Text style={styles.container1}> Submit</Text>
      </Pressable>
      {submittedtext ? (
        <Text style={styles.container1}>Result: {submittedtext}</Text>
      ) : null}
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  body: {
    backgroundColor: 'white',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  container: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  input1: {
    width: '100%',
    padding: 15,
    borderWidth: 2,
    borderRadius: 5,
    paddingVertical: 10,
  },

  button: {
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
  container1: {
    fontWeight: 'bold',
    fontSize: 15,
  },
});
