import {StyleSheet, Text, View} from 'react-native'
import React from 'react'
import {Redirect, Slot} from "expo-router";

const _Layout = () => {
    const isAuthenticatied =false;
    if(isAuthenticatied)return <Redirect href='/sign-in' />
    return <Slot/>
}
export default _Layout
const styles = StyleSheet.create({})
