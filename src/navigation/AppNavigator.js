import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import RateListScreen from '../screens/RateListScreen';
import RateDetailScreen from '../screens/RateDetailScreen';
import SavedScreen from '../screens/SavedScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#2f5bea' }}>
      <Tab.Screen
        name="Rates"
        component={RateListScreen}
        options={{
          title: 'Kurlar',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="swap-horizontal" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Saved"
        component={SavedScreen}
        options={{
          title: 'Kaydedilenler',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="bookmark" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
        <Stack.Screen
          name="RateDetail"
          component={RateDetailScreen}
          options={{ title: 'Kur Detayı', headerBackTitle: 'Geri' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}