import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ProtectedRoute from '@/context/ProtectedRoute'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@react-navigation/elements';

export default function DashBoardScreen() {
    const {user,logout}= useAuth();
  return (
    <ProtectedRoute>
    <View>
      <Text>DashBoard</Text>
      <Text>{user?.name}</Text>
      <Button 
      title="Logout" 
      onPress={logout} />
    </View>
    </ProtectedRoute>
        
  )
}

const styles = StyleSheet.create({})