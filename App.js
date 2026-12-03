
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import ListScreen from './screens/ListScreen';
import DetailScreen from './screens/DetailScreen';
import SavedScreen from './screens/SavedScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function TabScreens() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#087E67',
        tabBarInactiveTintColor: '#777777',
      }}
    >
      <Tab.Screen
        name="Liste"
        component={ListScreen}
        options={{ title: 'Döviz Kurları' }}
      />

      <Tab.Screen
        name="Kaydedilenler"
        component={SavedScreen}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="AnaEkran"
          component={TabScreens}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Detay"
          component={DetailScreen}
          options={{ title: 'Döviz Detayı' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
