import { StyleSheet, View, Image } from 'react-native';
import React from 'react';

const App = () => {
  return (
    <View style={styles.container}>
      <View style={styles.box1} />
      <View style={styles.box2}>
        <Image
          style={styles.img}
          source={{
            uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Ashoka_Chakra.svg/1024px-Ashoka_Chakra.svg.png',
          }}
        />
      </View>
      <View style={styles.box3} />
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',

    justifyContent: 'center',
  },

  box1: {
    height: 100,
    width: 500,
    backgroundColor: '#FF9933',
  },

  box2: {
    height: 100,
    width: 500,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
  img: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },

  box3: {
    height: 100,
    width: 500,
    backgroundColor: 'green',
  },
});
