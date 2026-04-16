import React from 'react';
import { Text, View, Button, StyleSheet, Image, KeyboardAvoidingView, ScrollView } from "react-native";
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Perfil'>;

export default function PerfilScreen({ route, navigation }: Props) {
    const { userName, userID } = route.params;

    return (
        <KeyboardAvoidingView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>

                <View style={styles.form}>
                    <View style={styles.header}>
                        <Image
                            source={require('../../assets/images/ong-logo.png')}
                            style={styles.logo}
                        />
                    </View>

                    {}
                    <Text style={styles.title}>Perfil do Usuário</Text>

                    <View style={styles.infoContainer}>
                        <Text style={styles.userNameText}>Olá, {userName}!</Text>
                        <Text style={styles.userIdText}>ID: {userID}</Text>
                    </View>

                    {}
                    <View style={styles.buttonContainer}>
                        <Button
                            title='Home'
                            onPress={() => navigation.navigate('Home', { userID, userName })}
                            color={"#c2a0e5"}
                        />

                        {}
                        <View style={{ height: 15 }} />

                        <Button
                            title='Logout'
                            onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Login' }] })}
                            color={"#8038cd"}
                        />
                    </View>
                </View>

            </ScrollView>
        </KeyboardAvoidingView >
    )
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
        backgroundColor: '#ffffff50',
        padding: 20,
        borderRadius: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: "#8038cd",
        marginBottom: 25,
        textAlign: 'center',
    },
    infoContainer: {
        marginBottom: 40,
        gap: 8,
    },
    userNameText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#4a4a4a',
        textAlign: "center"
    },
    userIdText: {
        fontSize: 15,
        color: '#666',
        textAlign: 'center'
    },
    buttonContainer: {
        marginTop: 10,
        width: '100%',
    },
});