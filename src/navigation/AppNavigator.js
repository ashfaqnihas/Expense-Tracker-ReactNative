import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Home from "../screens/Home";
import Create from "../screens/Create";
import Insights from "../screens/Insights";
import Profile from "../screens/Profile";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Category from "../screens/Category";
import AntDesign from "@expo/vector-icons/AntDesign";
//import { Color } from "react-native-gifted-chat/src/Color";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MyTabs() {
  return (
    <Tab.Navigator options={{ presentation: "modal", headerShown: false }}>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          presentation: "modal",
          headerShown: false,
          tabBarIcon: ({ color, size, focused }) => (
            <AntDesign name="home" size={24} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Create"
        component={Create}
        options={{
          presentation: "modal",
          headerShown: false,
          tabBarIcon: ({ color, size, focused }) => (
            <AntDesign name="plus-circle" size={24} color={color} />
          ),
        }}
        plus
      />
      <Tab.Screen
        name="Insights"
        component={Insights}
        options={{
          presentation: "modal",
          headerShown: false,
          tabBarIcon: ({ color, size, focused }) => (
            <AntDesign name="pie-chart" size={24} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="BottomTabs" component={MyTabs} />
      <Stack.Screen
        name="Category"
        component={Category}
        options={{ presentation: "modal", headerShown: false }}
      />
    </Stack.Navigator>
  );
}
