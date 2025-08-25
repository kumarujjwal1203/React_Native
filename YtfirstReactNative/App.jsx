import {
  Pressable,
  Text,
  SafeAreaView,
  Alert,
  Image,
  StyleSheet,
} from 'react-native';
import React from 'react';

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Let's Start React Native</Text>

      <Image
        style={styles.img}
        source={{
          uri: 'https://th.bing.com/th/id/R.8f6d437d59f2d47bac877d0dbe8fa818?rik=AZ%2bypycrvk86Eg&riu=http%3a%2f%2fpngimg.com%2fuploads%2fandroid_logo%2fandroid_logo_PNG27.png&ehk=bfjboxpdYpOos3mkfOEcyBrCguPtJTdJ8%2f150RXZU%2b8%3d&risl=&pid=ImgRaw&r=0',
        }}
      />

      <Pressable
        style={styles.button}
        onPress={() => Alert.alert('Button pressed')}
      >
        <Text style={styles.btn_text1}>Press Me </Text>
      </Pressable>
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    height: '100%',
    width: '100%',
    backgroundColor: '#80bbd0',
    gap: 10,
  },

  text: {
    marginTop: 20,
    textAlign: 'center',
    fontSize: 50,
    color: 'Black',
    fontWeight: 'bold',
  },
  img: {
    width: 80,
    height: 80,
    alignSelf: 'center',
    marginTop: 10,
  },

  button: {
    padding: 10,
    borderRadius: 50,
    width: 120,
    backgroundColor: 'cyan',
    marginTop: 100,
    alignSelf: 'center',
    borderWidth: 5,
    borderColor: 'black',
    borderBottomColor: 'red',
  },

  btn_text1: {
    color: 'black',
    fontWeight: 'bold',
    alignSelf: 'center',
  },
});
