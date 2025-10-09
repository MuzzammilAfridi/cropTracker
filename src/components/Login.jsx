import { View, Text, StyleSheet, Pressable, TextInput, Dimensions } from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import { Alert } from 'react-native';

const { width, height } = Dimensions.get('window');

const Login = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

const handleLogin = async () => {
  if (!email || !password) {
    Alert.alert('Error', 'Please fill all fields');
    return;
  }

  try {
    const response = await axios.post(
      'http://10.0.2.2:4040/auth/login', // Android emulator
      {
        email,
        password,
      },
      {
        withCredentials: true, // needed if backend uses HttpOnly cookie
      }
    );

    console.log('Login Response:', response.data);

    // Show success alert
    Alert.alert('Success', 'Logged in successfully');

    // Navigate to your main screen (Form in your example)
    navigation.replace('MainApp');

  } catch (err) {
    console.error('Login Error:', err.response?.data || err.message);
    Alert.alert('Error', err.response?.data?.message || 'Something went wrong');
  }
};

  return (
    <View style={styles.container}>
      <View style={styles.loginContainer}>
        <Text style={styles.title}>Log In</Text>
        <View>
          <TextInput
            placeholder="Enter email id"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
          />
          <TextInput
            placeholder="Password"
            value={password}
            secureTextEntry={true}
            style={styles.input}
            onChangeText={setPassword}
          />

          <Pressable onPress={handleLogin} style={styles.button}>
            <Text style={styles.buttonText}>Proceed</Text>
          </Pressable>
        </View>

        <Text style={styles.bottomText}>
          Newbie?{' '}
          <Text
            style={styles.link}
            onPress={() => navigation.navigate('SignUp')}>
            Create Account
          </Text>
        </Text>
      </View>
    </View>
  );
};

export default Login;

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
    color: '#075E54',
    textAlign: 'center',
    marginTop: 24,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#4FDCDC',
    borderRadius: 10,
    width: '93%',
    height: height * 0.068,
    padding: 12,
    marginVertical: 10,
    backgroundColor: '#fff',
    color: '#128C7E',
    fontSize: width * 0.05,
    alignSelf: 'center',
  },
  bottomText: {
    marginTop: 50,
    textAlign: 'center',
    color: '#000',
    fontSize: width * 0.04,
  },
  link: {
    color: '#075E54',
    fontWeight: 'bold',
    fontSize: width * 0.04,
  },
  button: {
    backgroundColor: '#075E54',
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    marginTop: 10,
    height: height * 0.07,
    width: '93%',
    alignSelf: 'center',
  },
  buttonText: {
    fontSize: width * 0.05,
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
