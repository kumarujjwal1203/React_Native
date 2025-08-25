import { useState } from 'react';
import {
  StyleSheet,
  View,
  TextInput,
  Pressable,
  Text,
  FlatList,
} from 'react-native';

const Create = ({ data, setdata }) => {
  const [Itemname, setItemName] = useState('');
  const [stockAmount, setStockAmount] = useState('');
  const [isEdit, setisEdit] = useState(false);
  const [editItemId, seteditItemId] = useState(null);
  const addItemHandler = () => {
    const newItem = {
      id: Date.now(),
      name: Itemname,
      stock: Number(stockAmount),
    };
    setdata([...data, newItem]);
    setItemName('');
    setStockAmount('');
    setisEdit(false);
  };

  const deleteItemHandler = id => {
    setdata(data.filter(item => item.id !== id));
  };

  const editItemHandler = item => {
    setisEdit(true);
    setItemName(item.name);
    seteditItemId(item.id);
  };

  const updateItemHandler = () => {
    setdata(
      data.map(item =>
        item.id === editItemId
          ? { ...item, name: Itemname, stock: Number(stockAmount) }
          : item,
      ),
    );
    setItemName('');
    setStockAmount('');
    setisEdit(false);
  };
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter an item name..."
        placeholderTextColor="#999"
        style={styles.input}
        value={Itemname}
        onChangeText={item => setItemName(item)}
      ></TextInput>

      <TextInput
        placeholder="Enter an StockAmount..."
        placeholderTextColor="#999"
        style={styles.input}
        value={stockAmount}
        onChangeText={item => setStockAmount(item)}
      ></TextInput>

      <Pressable
        style={styles.addbutton}
        onPress={() => {
          isEdit ? updateItemHandler() : addItemHandler();
        }}
      >
        <Text style={styles.text}>{isEdit ? 'Edit Item' : 'Add Item'} </Text>
      </Pressable>

      <View style={{ marginTop: 9 }}>
        <View style={styles.headingContainer}>
          <Text style={styles.headingText}>All Items in the stock</Text>
        </View>

        <FlatList
          data={data}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View
              style={[
                styles.itemContainer,
                { backgroundColor: item.stock < 10 ? '#FFCCCC' : '#D7f6BFFF' },
              ]}
            >
              <Text style={styles.ItemText}>{item.name}</Text>

              <View style={{ flexDirection: 'row', gap: 18 }}>
                <Text style={styles.ItemText}>{item.stock}</Text>
                <Pressable onPress={() => editItemHandler(item)}>
                  <Text style={styles.ItemText}>Edit</Text>
                </Pressable>
                <Pressable onPress={() => deleteItemHandler(item.id)}>
                  <Text style={styles.ItemText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          )}
          contentContainerStyle={{ gap: 10 }}
        />
      </View>
    </View>
  );
};

export default Create;

const styles = StyleSheet.create({
  container: {
    paddingVertical: '4%',
    gap: 12,
  },
  input: {
    borderWidth: 1.5,
    borderColor: 'black',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 15,
  },
  addbutton: {
    borderWidth: 1.5,
    borderColor: 'black',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 15,
    backgroundColor: '#CABFEEFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  headingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  headingText: {
    fontWeight: '500',
    fontSize: 17,
    margin: 10,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 7,
  },
  ItemText: {
    fontWeight: '400',
    fontSize: 15,
  },
});
