import React from "react";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from "./types/navigation";
import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import PerfilScreen from "./screens/PerfilScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();



export default function App() {

  return (
    <Stack.Navigator initialRouteName="Login"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ title: 'Acesso', headerShown: false }}
      />

      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Dashboard Principal'}}
      />

      <Stack.Screen
        name="Perfil"
        component={PerfilScreen}
        options={{ title: 'Dashboard Principal'}}
      />
    </Stack.Navigator>
  )
}