import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, View, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ListOfCrop = () => {
  const [crops, setCrops] = useState([
    { 
      id: 1, 
      name: 'Wheat', 
      season: 'Rabi', 
      sowingMonth: 'November', 
      harvestingMonth: 'April',
    //   image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Wheat_close-up.jpg/320px-Wheat_close-up.jpg'
    },
    { 
      id: 2, 
      name: 'Rice', 
      season: 'Kharif', 
      sowingMonth: 'June', 
      harvestingMonth: 'October',
    //   image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Rice_in_paddy_field.jpg/320px-Rice_in_paddy_field.jpg'
    },
    { 
      id: 3, 
      name: 'Maize', 
      season: 'Kharif', 
      sowingMonth: 'July', 
      harvestingMonth: 'November',
    //   image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Maize_field.JPG/320px-Maize_field.JPG'
    },
    { 
      id: 4, 
      name: 'Barley', 
      season: 'Rabi', 
      sowingMonth: 'October', 
      harvestingMonth: 'March',
    //   image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Barley_field.jpg/320px-Barley_field.jpg'
    },
  ]);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {/* <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" /> */}
      <View style={styles.textContainer}>
        <Text style={styles.crop}>{item.name}</Text>
        <Text>Season: {item.season}</Text>
        <Text>Sowing Month: {item.sowingMonth}</Text>
        <Text>Harvesting Month: {item.harvestingMonth}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
        <Text style={styles.heading}>List of Crops</Text>
      <FlatList
        data={crops}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 16 }}
      />
    </SafeAreaView>
  );
};

export default ListOfCrop;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  card: {
    flexDirection: 'row',
    padding: 12,
    borderWidth: 1,
    borderColor: '#4FDCDC',
    borderRadius: 8,
    marginBottom: 12,
    backgroundColor: '#fff',
   
    // elevation: 3, 
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 6,
    marginRight: 12,
    backgroundColor: '#ccc', // fallback color while image loads
  },
  textContainer: { flex: 1, justifyContent: 'center' },
  crop: { fontWeight: 'bold', fontSize: 18, marginBottom: 4, },
  heading:{
    textAlign:'center',
    marginVertical:10,
    fontSize:25,
    fontWeight:'600',
    backgroundColor:'#075E54',
    color:'#fff',
    paddingVertical:10,
    borderRadius:7
  }
});
