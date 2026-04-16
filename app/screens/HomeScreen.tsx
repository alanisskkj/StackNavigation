import { useRouter } from "expo-router";
import React from 'react';
import { Text, View, Image, StyleSheet, TouchableOpacity, ScrollView, Button } from "react-native";
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ route, navigation }: Props) {
    const { userName, userID } = route.params;

    return (
        <ScrollView style={styles.mainContainer} contentContainerStyle={styles.scrollContent}>
            
            <View style={styles.header}>
                <Image
                    source={require('../../assets/images/ong-logo.png')}
                    style={styles.logo}
                />
                <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={styles.userNameText}>Olá, {userName}, que bom ter você aqui para ajudar!</Text>
                    <Text style={styles.userIdText}>ID: {userID}</Text>
                </View>
            </View>

            <View style={styles.centerContent}>
                <Image
                    source={require('../../assets/images/header-ong (2).png')}
                    style={styles.imageHeader}
                />
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => console.log('Conhecer Projetos')}
                >
                    <Text style={styles.buttonText}>Conhecer Projetos</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Causas Urgentes : </Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>Abrigo Patinhas</Text>
                        <Text style={styles.cardSub}>Faltam 20kg de ração para o final de semana.</Text>
                        <TouchableOpacity style={styles.cardButton}>
                            <Text style={styles.cardButtonText}>Doar Agora</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>Sopa do Bem</Text>
                        <Text style={styles.cardSub}>Precisamos de 3 voluntários para hoje às 19h.</Text>
                        <TouchableOpacity style={styles.cardButton}>
                            <Text style={styles.cardButtonText}>Ser Voluntário</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </View>

            <View style={styles.footer}>
                <Button title='Voltar' onPress={() => navigation.goBack()} color="#c2a0e5" />
                <View style={{ marginVertical: 5 }} />
                <Button title='Ver Perfil' onPress={() => navigation.navigate('Perfil', { userID, userName })} color="#c2a0e5" />
                <View style={{ marginVertical: 5 }} />
                <Button title='Logout' onPress={() => navigation.reset({
                    index: 0, routes: [{ name: 'Login' }]
                })} color="#d9534f" />
            </View>
            
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    mainContainer: { 
        flex: 1, 
        backgroundColor: "#f1dfff" 
    },
    scrollContent: {
        paddingBottom: 40
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingTop: 50,
        marginBottom: 10
    },
    userNameText: { fontSize: 16, fontWeight: 'bold', color: '#4a4a4a' },
    userIdText: { fontSize: 12, color: '#666' },
    logo: {
        width: 80,
        height: 80,
        resizeMode: "contain"
    },
    centerContent: {
        alignItems: "center",
        paddingVertical: 10
    },
    button: {
        backgroundColor: "#c2a0e5",
        paddingVertical: 16, 
        paddingHorizontal: 40, 
        borderRadius: 12
    },
    buttonText: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: '600'
    },
    imageHeader: {
        width: '90%',
        height: 200,
        resizeMode: "cover",
        borderRadius: 15,
        marginBottom: 20
    },
    section: {
        padding: 20
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#4a4a4a',
        marginBottom: 15
    },
    horizontalScroll: {
        flexDirection: 'row'
    },
    card: {
        backgroundColor: "#fff",
        width: 260,
        padding: 15,
        borderRadius: 20,
        marginRight: 15,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333'
    },
    cardSub: {
        fontSize: 14,
        color: '#666',
        marginVertical: 10,
        lineHeight: 20,
    },
    cardButton: {
        backgroundColor: "#c2a0e5",
        padding: 10,
        borderRadius: 10,
        alignItems: 'center'
    },
    cardButtonText: {
        color: "#fff",
        fontWeight: "bold"
    },
    footer: {
        paddingHorizontal: 20,
        marginTop: 10
    }
});