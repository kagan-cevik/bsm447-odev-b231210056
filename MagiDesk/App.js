import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ListeScreen from './src/screens/ListeScreen';
import DetayScreen from './src/screens/DetayScreen';
import KaydedilenlerScreen from './src/screens/KaydedilenlerScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function Tabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Liste" 
      component={ListeScreen}
      options={({ route }) => ({
    headerStyle: { backgroundColor: '#cdcdcd' },
    headerTintColor: '#100202',
  })}
       />
      <Tab.Screen name="Kaydedilenler" 
      component={KaydedilenlerScreen}
      options={({ route }) => ({
    headerStyle: { backgroundColor: '#cdcdcd' },
    headerTintColor: '#100202',
  })}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Sekmeler" component={Tabs} options={{ headerShown: false }}/>
        
        <Stack.Screen name="Detay" 
        component={DetayScreen}
         options={({ route }) => ({
    title: route.params.item.name,
    headerStyle: { backgroundColor: '#cdcdcd' },
    headerTintColor: '#100202',
  })} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}