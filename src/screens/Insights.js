import { FlatList, StyleSheet, Text, View } from "react-native";
import React from "react";
import { PieChart } from "react-native-gifted-charts";
import tailwind from "twrnc";
import { useExpense } from "../context/ExpenseContext";
import { processDataForPieChart } from "../helper";
import { SafeAreaView } from "react-native-safe-area-context";

const Insights = () => {
  const { expense } = useExpense();

  const pieChartData = processDataForPieChart(expense);

  const renderListItem = ({ item }) => {
    return (
      <View
        style={tailwind`flex-row items-center justify-between p-4 border-b border-gray-200`}
      >
        <View style={tailwind`flex-row items-center`}>
          <View
            style={[
              tailwind`w-7 h-7 p-1 rounded-full mr-3`,
              { backgroundColor: item.color },
            ]}
          ></View>
          <Text style={tailwind` text-base text-gray-700`}>{item.name}</Text>
        </View>

        <View style={tailwind`items-end`}>
          <Text style={tailwind`text-base font-bold text-gray-800`}>
            $ {item.amount.toFixed(2)}
          </Text>
          <Text style={tailwind`text-sm text-gray-500`}>{item.value}%</Text>
        </View>
      </View>
    );
  };
  return (
    <SafeAreaView style={tailwind`bg-white flex-1`}>
      <Text
        style={tailwind`text-3xl font-bold text-center text-gray-600 my-10`}
      >
        Spending Summary
      </Text>
      <View style={tailwind`items-center`}>
        <PieChart
          donut
          data={pieChartData}
          showText
          textColor="white"
          innerRadius={50}
        />
      </View>
      <FlatList
        data={pieChartData}
        renderItem={renderListItem}
        keyExtractor={(item) => item.name}
      />
    </SafeAreaView>
  );
};

export default Insights;

const styles = StyleSheet.create({});
