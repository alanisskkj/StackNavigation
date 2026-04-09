import React, { useState } from 'react';
import { Text, View, TextInput, Button, StyleSheet } from "react-native";
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import PerfilScreen from './PerfilScreen';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ route, navigation }: Props) {
    const { userName, userID } = route.params;

    return (
        <View>
            <Text>Bem-Vindo, {userName}</Text>
            <Text>Seu ID é : {userID}</Text>

            <View>
                <Button title='Voltar' onPress={() => navigation.goBack} />

                <Button title='Logout' onPress={() => navigation.reset({
                    index: 0, routes: [{ name: 'Login' }]
                })}
                />

                <Button title='Ver Perfil' onPress={() => navigation.navigate('Perfil', {userID , userName})}
                />
            </View>

        </View>
    )
}

