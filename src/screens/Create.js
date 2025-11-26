import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import React, { useState } from "react";
import tailwind from "twrnc";
import { useExpense } from "../context/ExpenseContext";
import { SafeAreaView } from "react-native-safe-area-context";

const Create = ({ navigation, route }) => {
  const { addExpense } = useExpense();
  const [amount, setAmount] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState({});

  React.useEffect(() => {
    if (route.params?.category) {
      // console.log("params", route.params?.category);
      setCategory(route.params?.category);
    }
  }, [route.params?.category]);

  const handleExpense = () => {
    if (!amount || !title || !category) {
      // console.log("All fields are required");

      Alert.alert("All fields are required");

      return;
    }
    console.log("Amount ", amount);
    console.log("Title ", title);
    console.log("Category", category.name);
    addExpense({
      title,
      amount,
      category,
    });
    setAmount(null);
    setTitle("");
    setCategory({
      name: "Food",
      icon: "🍔",
      color: "#FFD700",
    });
    navigation.goBack();
  };
  const handleCategoryInput = () => {
    navigation.navigate("Category");
  };
  return (
    <SafeAreaView>
      <ScrollView
        contentContainerStyle={tailwind`p-6`}
        keyboardShouldPersistTaps="always"
      >
        <Text style={tailwind`text-3xl font-bold text-black`}>
          Add new Expense
        </Text>
        <Text style={tailwind`text-base text-gray-500 mt-2 mb-8`}>
          Enter the details of your expense to help you track your spending
        </Text>

        {/* 1st input  */}

        <View style={tailwind`mb-5`}>
          <Text style={tailwind`text-lg font-semibold  text-gray-600 mb-2`}>
            Enter Amount
          </Text>
          <TextInput
            placeholder="Rs0.00"
            style={tailwind`border-2 border-gray-300 p-4 rounded-xl text-lg`}
            value={amount}
            onChangeText={setAmount}
          />
        </View>
        {/* 2nd input  */}
        <View style={tailwind`mb-5`}>
          <Text style={tailwind`text-lg font-semibold text-gray-600 mb-2`}>
            Title
          </Text>
          <TextInput
            placeholder="What was it for ?"
            style={tailwind`border-2 border-gray-300 p-4 rounded-xl text-lg`}
            value={title}
            onChangeText={setTitle}
          />
        </View>
        {/* 3rd input */}

        <View style={tailwind`mb-5`}>
          <Text style={tailwind`text-lg font-semibold text-gray-600 mb-2`}>
            Category
          </Text>
          <Pressable
            onPress={handleCategoryInput}
            style={tailwind` border border-gray-400 p-4 rounded-xl flex-row justify-between items-center`}
          >
            <View style={tailwind`flex-row`}>
              <Text style={tailwind`text-2xl mr-3`}>
                {category.icon || "🍔"}
              </Text>
              <Text style={tailwind`text-lg`}>{category.name || "Food"}</Text>
            </View>
            <Text style={tailwind`text-2xl text-gray-400`}>&gt;</Text>
          </Pressable>
        </View>

        {/* Footer Section */}
        <Pressable
          style={tailwind`bg-black p-6 rounded-lg mt-8 `}
          onPress={handleExpense}
        >
          <Text style={tailwind` text-white text-center`}>Add Expense</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Create;

const styles = StyleSheet.create({});
