import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'

export default function ProfileScreen() {
    const router = useRouter();
  return (
    <View>
      <Text>ProfileScreen</Text>
      <Button
      title='Dashboard'
      onPress={()=>router.push('/dashboard')}

      />
    </View>
  )
}

const styles = StyleSheet.create({})