import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View, ActivityIndicator, Pressable, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';
import { useNavigation, useIsFocused } from '@react-navigation/native';


const { width, height } = Dimensions.get('window');

const ListOfCrop = () => {
  const isFocused = useIsFocused();
  const navigation = useNavigation()
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCrops = async () => {
    try {
      const response = await axios.get(
        'http://10.0.2.2:4040/crops/all', 
        { withCredentials: true } 
      );
      setCrops(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching crops:', err.response?.data || err.message);
      setLoading(false);
    }
  };

 useEffect(() => {
    if (isFocused) {
      fetchCrops();
    }
  }, [isFocused])

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.textContainer}>
        <Text style={styles.crop}>{item.cropName}</Text>
        <Text>Season: {item.season}</Text>
        <Text>Area: {item.area}</Text>
        <Text>Expected Yield: {item.expectedYield}</Text>
      </View>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color="#075E54" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>List of Crops</Text>
      <FlatList
        data={crops}
        keyExtractor={(item) => item._id} // assuming MongoDB _id
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 16 }}
      />

      <Pressable  onPress={() => navigation.navigate('Add Crop')}  style={styles.button}>
                        <Text style={styles.buttonText}>Add</Text>
                    </Pressable>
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
   
   
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 6,
    marginRight: 12,
    backgroundColor: '#ccc',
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
  },

          button: {
    backgroundColor: '#075E54',
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent:'center',
    borderRadius: 10,
    marginTop: 10,
    height: height * 0.07, 
    width:'93%',
    marginHorizontal:'auto'
  },
  buttonText: {
    fontSize: width*0.05,
    fontFamily: 'OpenSans-Bold',
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    
  },
});
