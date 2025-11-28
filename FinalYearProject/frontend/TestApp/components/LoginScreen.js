import React, { useState } from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';
import InputField from '../components/InputField';
import CustomButton from '../components/CustomButton';
import Colors from '../theme/Colors';
import { useApp } from "../AppContext";
import * as SecureStore from 'expo-secure-store'  //just like localstorage to store jwt token 

export default function LoginScreen({navigation}) {

   const { setName , setVideoCount, setChallengeCount,} = useApp();

  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")

  async function Login(){
    console.log(email)
    console.log(password)
    try{
    let res=await fetch("http://11.5.107.159:2000/user/login",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({email,password})
    })

    let data=await res.json()
    // console.log(data)
    if(data.status!="Ok"){
      alert("Invalid Username/Password")
      return
    }
    console.log(data)
    await SecureStore.setItemAsync('token',data.token)
    navigation.navigate("Home")
    setName(data.name);
    setVideoCount(data.video_count)
    setChallengeCount(data.challenge_count)
    
    // console.log(data.token)
  }
  catch(error){
    console.log(error)
  }
  }

  return (
    <ImageBackground
      source={require('../assets/login_bg.png')} // optional stadium background
      style={styles.container}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>AI SPORTS</Text>
        <Text style={styles.subtitle}>TALENT HUNT</Text>

        <InputField icon="person-outline" placeholder="Username"  onChangeText={setEmail}/>
        <InputField icon="lock-closed-outline"  placeholder="Password" secureTextEntry onChangeText={setPassword} />

        <CustomButton title="Login" onPress={() => Login()} />

        <View style={styles.footer}>
          <Text style={styles.footerText}>New here?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.link}> Create Account</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: { 
     justifyContent: 'center',
     flex:1,
     },
  overlay: {
    padding: 20,
    //backgroundColor: 'rgba(10, 25, 47, 0.85)',
    borderRadius: 12,
    margin: 20,
  },
  title: {
    color: Colors.primary,
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    color: Colors.text,
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 30,
  },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  footerText: { color: Colors.placeholder },
  link: { color: Colors.primary, fontWeight: '600' },
});

