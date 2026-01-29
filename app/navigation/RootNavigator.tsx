import React from 'react'
import { useAuthStore } from '../store/auth.store'
import AuthNavigator from './AuthNavigator'
import StudentDrawerNavigator from './StudentDrawerNavigator'
import AdminDrawerNavigator from './AdminDrawerNavigator'

const RootNavigator = () => {
    const {isAuthenticated, user} = useAuthStore()
    if (!isAuthenticated) return <AuthNavigator/>

    if (user?.role === 'admin') return <AdminDrawerNavigator/> 
    return  <StudentDrawerNavigator/>
}

export default RootNavigator
