import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import InputField from '../components/InputField';
import CustomButton from '../components/CustomButton';
import Colors from '../theme/Colors';

export default function RegisterScreen({ navigation }) {

  const [name,setName]=useState("")
  const [age,setAge]=useState("")
  const [height,setHeight]=useState("")
  const [weight,setWeight]=useState("")
  const [address,setAddress]=useState("")
  const [pin_code,setPincode]=useState("")
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")

  async function register() {
    if(name==""||age==""||height==""||weight==""||address==""||pin_code==""){
      alert("fill all details first")
      return
    }
    // console.log(name)
    // console.log(age)
    // console.log(height)
    // console.log(weight)
    // console.log(address)
    // console.log(pin_code)
    try{
    let res= await fetch("http://11.5.107.159:2000/user/register",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({name,age,height,weight,address,pin_code,email,password})
    })

    let data= await res.json()
    console.log(data)
    if(data.status=="Ok"){
        alert("User registerd")
        navigation.navigate("Login")
    }
    else{
      alert("garbar h re baba")
    }
  }
    catch (err){
      console.log(err)
      
    }
  }
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <InputField icon="person-outline" placeholder="Name" onChangeText={setName} />
      <InputField icon="person-outline" placeholder="Email" onChangeText={setEmail} />
      <InputField icon="pin-outline" placeholder="Set Password" onChangeText={setPassword}/>
      <InputField icon="calendar-outline" placeholder="Age" keyboardType="numeric" onChangeText={setAge}/>
      <InputField icon="body-outline" placeholder="Height (cm)" keyboardType="numeric" onChangeText={setHeight}/>
      <InputField icon="barbell-outline" placeholder="Weight (kg)" keyboardType="numeric" onChangeText={setWeight}/>
      <InputField icon="home-outline" placeholder="Address" onChangeText={setAddress}/>
      <InputField icon="pin-outline" placeholder="Pin Code" keyboardType="numeric" onChangeText={setPincode}/>

      <CustomButton title="Register" onPress={() => register()} />
      <CustomButton title="Back to Login" onPress={() => navigation.goBack()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 30,
    backgroundColor: Colors.background,
  },
  title: {
    color: Colors.primary,
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
});
