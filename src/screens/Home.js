import { Button, StyleSheet, Text, View, FlatList } from "react-native";
import React from "react";
import tailwind from "twrnc";
import EmptyList from "../components/EmptyList";
import ExpenceItemCard from "../components/ExpenceItemCard";
import { useExpense } from "../context/ExpenseContext";
import { SafeAreaView } from "react-native-safe-area-context";
//import { FlatList } from "react-native/types_generated/index";

export const expenseData = [
  {
    id: "1",
    icon: "💒",
    title: "Grocery Shopping",
    category: "Food",
    amount: 1250.0,
    date: "2025-09-06",
    color: "#FFD700", // Yellow
  },

  {
    id: "2",
    icon: "🚗",
    title: "Uber to Airport",
    category: "Transportation",
    amount: 3170.0,
    date: "2025-09-06",
    color: "#00FFFF", // Light Salmon
  },
  {
    id: "3",
    icon: "👗",
    title: "Clothing",
    category: "Dress",
    amount: 1000.0,
    date: "2025-012-16",
    color: "#FF00FF", // Light Salmon
  },
  {
    id: "4",
    icon: "❤️",
    title: "Give Some One",
    category: "Gift",
    amount: 200.0,
    date: "2025-11-26",
    color: "#7FFFD4", // Light Salmon
  },
];

const Home = ({ navigation }) => {
  const { expense } = useExpense();
  const totalSpent = expense.reduce((sum, item) => sum + item.amount, 0);
  return (
    <SafeAreaView style={tailwind`flex-1`}>
      <View style={tailwind`px-5 pt-5 pb-3`}>
        <Text style={tailwind`text-4xl font-bold text-black`}>Hello 👋</Text>
        <Text style={tailwind`text-base text-gray-500 mt-1`}>
          Start tracking your expenses easily.
        </Text>
      </View>

      <View
        style={tailwind`bg-black rounded-3xl p-6 my-5 mx-5 items-center shadow-lg`}
      >
        <Text style={tailwind`text-base text-gray-400`}>Spent so far</Text>
        <Text style={tailwind` text-base text-white text-4xl mt-2 font-bold`}>
          ${totalSpent.toFixed(2)}
        </Text>
      </View>

      <FlatList
        data={expense}
        //data={[]}
        renderItem={({ item }) => <ExpenceItemCard item={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListEmptyComponent={<EmptyList />}
      />

      {/* <Button onPress={() => navigation.navigate("Profile")} title="Profile" /> */}
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({});
