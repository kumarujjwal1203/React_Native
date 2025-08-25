import { Pressable, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import AllItems from './AllItems';
import Create from './Create';

const HomeScreen = () => {
  const [view, setView] = useState(0);
  const [data, setData] = useState([
    { id: 1, name: 'Wheat', stock: 5, unit: 'kg' },
    { id: 2, name: 'Cerelac', stock: 5, unit: 'kg' },
    { id: 3, name: 'Spices', stock: 5, unit: 'kg' },
    { id: 4, name: 'Biscuit', stock: 25, unit: 'kg' },
    { id: 5, name: 'Namkeen', stock: 50, unit: 'kg' },
  ]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <View style={styles.buttonContainer}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            view === 0 && styles.activeButton,
            pressed && styles.pressedButton,
          ]}
          onPress={() => setView(0)}
        >
          <Text style={[styles.btntxt, view === 0 && styles.activeText]}>
            All Items
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            view === 1 && styles.activeButton,
            pressed && styles.pressedButton,
          ]}
          onPress={() => setView(1)}
        >
          <Text style={[styles.btntxt, view === 1 && styles.activeText]}>
            Low Stock
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            view === 2 && styles.activeButton,
            pressed && styles.pressedButton,
          ]}
          onPress={() => setView(2)}
        >
          <Text style={[styles.btntxt, view === 2 && styles.activeText]}>
            Create
          </Text>
        </Pressable>
      </View>

      {view === 0 && <AllItems data={data} />}
      {view === 1 && <AllItems data={data.filter(item => item.stock < 10)} />}
      {view === 2 && <Create data={data} setdata={setData} />}
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    padding: '6%',
    backgroundColor: '#DBE4C9',
  },
  title: {
    fontSize: 26,
    marginTop: '3%',
    color: '#0A400C',
    fontWeight: '500',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginVertical: 15,
  },

  button: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderWidth: 0.8,
    borderRadius: 50,
    borderColor: 'black',
    backgroundColor: '#FEFAE0',
  },
  pressedButton: {
    backgroundColor: '#e6dff7',
  },
  activeButton: {
    backgroundColor: '#471396',
  },

  btntxt: {
    color: '#471396',
    fontWeight: 'bold',
    fontSize: 15,
  },
  activeText: {
    color: '#fff',
  },
});
