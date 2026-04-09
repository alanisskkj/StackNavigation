import React, { useState } from 'react';
import { Text, View, TextInput, Button, StyleSheet } from "react-native";
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import{RootStackParamList} from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen ({navigation}: Props){
    const [nome, setNome] = useState('');

    const realizarLogin = () =>{
        if(nome.length > 0){
            navigation.navigate('Home',{
                userID: 'ID-'+Math.random().toString(),
                userName: nome
            });
        }
    }

    return (
        <View>
            <Text>Sistema de Tarefas</Text>
            <TextInput
            placeholder="Digite seu nome..."
            value={nome}
            onChangeText={setNome}
            />
            <Button title="Entrar" onPress={realizarLogin}/>
        </View>
    );
}