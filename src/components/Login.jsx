import { View, Text, StyleSheet, Pressable, TextInput, Dimensions } from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const Login = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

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

          <Pressable onPress={()=>navigation.navigate('Form')} style={styles.button}>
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
