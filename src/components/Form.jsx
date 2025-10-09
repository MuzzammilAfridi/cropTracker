import { Button, Pressable, StyleSheet, Text, TextInput, View, Dimensions } from 'react-native'
import React, { useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import { Alert } from 'react-native';


const { width, height } = Dimensions.get('window');

const Form = () => {
    const navigation = useNavigation();
      const [cropName, setCropName] = useState('');
  const [area, setArea] = useState('');
  const [expectedYield, setExpectedYield] = useState('');
  const [season, setSeason] = useState('');


 const handleAddCrop = async () => {
  if (!cropName || !area || !expectedYield || !season) {
    Alert.alert('Error', 'Please fill all fields');
    return;
  }

  try {
    const response = await axios.post(
      'http://10.0.2.2:4040/crops/add', 
      {
        cropName,
        area,
        expectedYield,
        season,
      },
      {
        withCredentials: true, // needed if backend uses HttpOnly cookie
      }
    );

    console.log('Add Crop Response:', response.data);
    Alert.alert('Success', 'Crop added successfully');

    // Clear form fields after success
    setCropName('');
    setArea('');
    setExpectedYield('');
    setSeason('');

    // Optionally navigate to another screen
    navigation.navigate('Crops List');

  } catch (err) {
    console.error('Add Crop Error:', err.response?.data || err.message);
    Alert.alert('Error', err.response?.data?.message || 'Something went wrong');
  }
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Crop</Text>
      <TextInput placeholder="Crop name" value={cropName} onChangeText={setCropName} style={styles.input} />
      <TextInput placeholder="Area" value={area} onChangeText={setArea} style={styles.input} />
      <TextInput placeholder="Expected Yield" value={expectedYield} onChangeText={setExpectedYield} style={styles.input} />
      <TextInput placeholder="Season" value={season} onChangeText={setSeason}   style={[styles.input]}  />
       <Pressable onPress={handleAddCrop} style={styles.button}>
                  <Text style={styles.buttonText}>Done</Text>
              </Pressable>
    </View>
  );
}

export default Form

const styles = StyleSheet.create({
  container:{
    flex:1,
    padding:10,
    // justifyContent:'center',
    marginTop:50
},
  title:{fontSize:25,marginBottom:18,textAlign:'center', fontWeight:'600'},
  input:{borderWidth:1, borderColor: '#4FDCDC',padding:8,marginBottom:10,borderRadius: 10, fontSize:20,
    width:'93%', height:'6.8%', alignSelf:'center'},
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