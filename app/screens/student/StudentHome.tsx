import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useAuthStore } from '../../store/auth.store'

const StudentHome = () => {
  const {logout} = useAuthStore()
  return (
    <View>
      <Text>StudentHome</Text>
      <Button title='Logout' onPress={logout}></Button>
    </View>
  )
}

export default StudentHome

const styles = StyleSheet.create({})