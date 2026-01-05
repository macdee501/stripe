import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useRouter } from 'expo-router';

export default function RegisterScreen() {
    const {register} = useAuth();
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState(""); 
    const [name, setName] = useState("");

    // Function to handle user registration
    const handleRegister = async () => { 
        try { 
            await register(email, password, name); 
            router.replace("/login"); 
            // redirect after register 
            } catch (err) 
            { 
              Alert.alert("Registration Error", (err as Error).message); 
            } 
        };
  return (
    <View>
      <Text>Register</Text>
      <TextInput 
      placeholder="Name" 
      value={name} 
      onChangeText={setName} />
      <TextInput 
      placeholder="Email" 
      value={email} 
      onChangeText={setEmail} 
       />
      <TextInput 
      placeholder="Password" 
      value={password} 
      onChangeText={setPassword} 
      secureTextEntry 
       />
      <Button 
      title="Register" 
      onPress={handleRegister} />
      <Button 
      title="Go to Login" 
      onPress={() => router.push("/login")} />
    </View>
  )
}

const styles = StyleSheet.create({})