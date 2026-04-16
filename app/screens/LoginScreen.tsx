import React, { useState } from 'react';
import {
    StyleSheet, Text, View, TextInput, TouchableOpacity, Image, Keyboard, KeyboardAvoidingView, Platform, ScrollView, Button
} from "react-native";
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
    const [nome, setNome] = useState('');

    const realizarLogin = () => {
        if (nome.length > 0) {
            Keyboard.dismiss();
            navigation.navigate('Home', {
                userID: 'ID-' + Math.floor(Math.random() * 10000),
                userName: nome
            });
        }
    }

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.container}
        >
            <ScrollView contentContainerStyle={styles.scrollContent}>

                { }
                <View style={styles.mainBox}>

                    <View style={styles.header}>
                        <Image
                            source={require('../../assets/images/ong-logo.png')}
                            style={styles.logo}
                        />
                    </View>

                    <View style={styles.form}>
                        <Text style={styles.title}>Fazer Login</Text>

                        <TextInput
                            style={styles.input}
                            placeholder="Digite seu nome..."
                            placeholderTextColor="#9a67cc"
                            value={nome}
                            onChangeText={setNome}
                        />

                        { }
                        <View style={{ height: 10 }} />

                        <Button
                            title="Entrar"
                            onPress={realizarLogin}
                            color={"#8038cd"}
                        />
                    </View>

                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#e3cff8",
    },
    scrollContent: {
        flexGrow: 1,
        padding: 30,
        justifyContent: 'center',
    },
    mainBox: {
        backgroundColor: '#ffffff50',
        padding: 25,
        borderRadius: 20,
        width: '100%',
    },
    header: {
        alignItems: "center",
        marginBottom: 30,
    },
    logo: {
        width: 180,
        height: 80,
        resizeMode: 'contain',
    },
    form: {
        width: '100%',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: "#8038cd",
        marginBottom: 25,
        textAlign: 'center',
    },
    input: {
        backgroundColor: "#fff",
        height: 55,
        borderRadius: 12,
        paddingHorizontal: 20,
        fontSize: 16,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: "#c2a0e5",
    }
});