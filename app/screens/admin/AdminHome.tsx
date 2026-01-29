import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useAuthStore } from '../../store/auth.store'

const AdminHome = () => {
  const {logout} = useAuthStore()
  return (
    <View>
      <Text>AdminHome</Text>
      <Button title='Logout' onPress={logout}></Button>
    </View>
  )
}

export default AdminHome

const styles = StyleSheet.create({})