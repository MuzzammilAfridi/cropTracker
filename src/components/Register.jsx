import { View, Text, StyleSheet, Pressable, Image, Alert, Dimensions, TextInput } from 'react-native';
import axios from 'axios';
import React, { useState } from 'react'
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');


const Register = () => {
    const navigation = useNavigation()
      const [name, setName] = useState('');
      const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');


 const handleSignUp = async () => {
  if (!name || !email || !password) {
    Alert.alert('Error', 'Please fill all fields');
    return;
  }

  try {
    const response = await axios.post('http://10.0.2.2:4040/auth/register', {
      name,
      email,
      password,
    }, {
      withCredentials: true, // needed if backend uses cookies
    });

    console.log('Register Response:', response.data);
    Alert.alert('Success', 'Account created successfully');

    // Optionally navigate to Login screen
    navigation.navigate('Login');

  } catch (err) {
    console.error('Register Error:', err.response?.data || err.message);
    Alert.alert('Error', err.response?.data?.message || 'Something went wrong');
  }
};

  return (
 <View style={styles.container}>
     

      <View style={styles.loginContainer}>
        <Text style={styles.title}>Sign Up</Text>
        <View >
          <TextInput
            placeholder="Enter your name"
            value={name}
            onChangeText={setName}
            style={styles.input}
          />
          <TextInput
            placeholder="Enter email id"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
          />
          <TextInput
            placeholder="Password"
            value={password}
            // secureTextEntry
            style={styles.input}
            onChangeText={setPassword}
          />
         
        <Pressable style={styles.button} onPress={handleSignUp}>
            <Text style={styles.buttonText}>Proceed</Text>
        </Pressable>
      
        </View>

        <Text style={styles.bottomText}>
  Existing User?{' '}
  <Text
    style={styles.link}
    onPress={() => navigation.navigate('Login')}>
    Login
  </Text>
</Text>

      </View>
    </View>
  )
}

export default Register

const styles = StyleSheet.create({
 container: {
  flex: 1,
  justifyContent: 'flex-end',
  backgroundColor: '#075E54',
},


  loginContainer: {
    borderTopRightRadius: 32,
    borderTopLeftRadius: 32,
    height: '64.62%',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: width * 0.08,
    fontFamily: 'Poppins-SemiBold',
    // marginBottom: 10,
    color: '#075E54',
    textAlign: 'center',
    marginTop: 24,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#4FDCDC',
    borderRadius: 10,
    width:'93%',
    height: height * 0.068,
    // alignSelf:'center',
    padding: 12,
    marginVertical: 10,
    backgroundColor: '#fff',
    color:'#128C7E',//input text color
    fontFamily:'OpenSans-Regular',
    fontSize: width * 0.05,
    // justifyContent: 'center',
    alignItems:'center',
    marginHorizontal:'auto'
  },
  forgot: {
    textAlign: 'right',
    color: '#000000',
    marginVertical: 10,
    fontSize: width * 0.04,
    fontFamily: 'OpenSans-Regular',
  },
  bottomText: {
    marginTop: 50,
    textAlign: 'center',
    color: '#000000',
    fontSize: width * 0.04,
    fontFamily: 'OpenSans-Regular',
  },
  link: {
    color: '#075E54',
    fontWeight: 'bold',
    fontSize: width * 0.04,
    fontFamily: 'OpenSans-Bold',
  },
    button: {
    backgroundColor: '#075E54',
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent:'center',
    borderRadius: 10,
    marginTop: 10,
    height: height * 0.07, // 7% of screen height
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