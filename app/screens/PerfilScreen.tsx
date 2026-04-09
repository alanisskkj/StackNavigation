import React, { useState } from 'react';
import { Text, View, TextInput, Button, StyleSheet } from "react-native";
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Perfil'>;

export default function PerfilScreen({ route, navigation }: Props) {
    const { userName, userID } = route.params;

    return (
        <View>
            <Text>Perfil do Usuário</Text>
            <Text>Bem-Vindo, {userName}</Text>
            <Text>Seu ID é : {userID}</Text>

            <View>
                <Button title='Home' onPress={() => navigation.navigate('Home', {userID , userName})}
                                />

                <Button title='Voltar' 
                onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Login' }] })} />
            </View>

        </View>
    )
}

