// model Screen

import { StyleSheet, Text, View, Pressable, FlatList } from "react-native";
import React from "react";
import tailwind from "twrnc";
import { CATEGORIES } from "../constant";
import { SafeAreaView } from "react-native-safe-area-context";

const Category = ({ navigation }) => {
  const handleSelectionCategory = (category) => {
    // console.log("Selected Categoey", category);
    navigation.popTo("BottomTabs", {
      screen: "Create",
      params: { category },
    });
  };
  const renterItem = ({ item }) => {
    return (
      <Pressable
        onPress={() => handleSelectionCategory(item)}
        style={tailwind`flex-1 items-center p-4 m-2 bg-white rounded-xl shadow-sm border border-gray-200`}
      >
        <Text style={tailwind`text-4xl`}>{item.icon}</Text>
        <Text
          style={tailwind`mt-2 text-center text-sm font-medium text-gray-700`}
        >
          {item.name}
        </Text>
      </Pressable>
    );
  };
  return (
    <SafeAreaView>
      <View style={tailwind` p-5 mt-2`}>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={tailwind`text-2xl font-bold`}> X</Text>
        </Pressable>
        <Text style={tailwind`text-3xl font-bold text-black mt-4`}>
          Select Category
        </Text>
        <Text style={tailwind`text-base text-gray-500 mb-2 mt-2`}>
          Select a category that best describes what you spent money on
        </Text>
      </View>

      <FlatList
        data={CATEGORIES}
        renderItem={renterItem}
        keyExtractor={(item) => item.name}
        numColumns={2}
        contentContainerStyle={tailwind`p-4`}
      />
    </SafeAreaView>
  );
};

export default Category;

const styles = StyleSheet.create({});
