import { StyleSheet, Text, View, } from 'react-native';
import { HomeScreen } from './src/screens/home/home';
import { AutorScreen } from './src/screens/autor/autor';
import { LibroScreen } from './src/screens/libro/libro';
import { FormAutorScreen } from './src/screens/autor/autor_form';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, StackView } from '@react-navigation/stack';
import { GeneroScreen } from './src/screens/genero/genero'; 
import { LibroFormScreen } from './src/screens/libro/libro_form';
import { GeneroFormScreen } from "./src/screens/genero/genero_form";




const Stack = createStackNavigator();


export default function App() {
  return (
    <NavigationContainer>
        <Stack.Navigator>
            <Stack.Screen name='Home' component={HomeScreen} options={{title:'Inicio'}}/>
            <Stack.Screen name='Autor' component={AutorScreen} />
            <Stack.Screen name='Libro' component={LibroScreen}/>
            <Stack.Screen name='AutorForm' component={FormAutorScreen} options={{title:'Crear autor'}}/>
            <Stack.Screen name='Genero' component={GeneroScreen} />
           <Stack.Screen name='GeneroFormScreen' component={GeneroFormScreen} options={{title:'Crear género'}}/>
            <Stack.Screen name='LibroForm' component={LibroFormScreen} options={{ title: 'Crear libro' }} />
        </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
