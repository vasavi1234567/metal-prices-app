import React from "react";
import { View, Text } from "react-native";

export default function DetailsScreen({ route }) {
  const { name, data } = route.params;

  if (!data) {
    return <Text style={{ padding: 20 }}>No data available</Text>;
  }

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 8 }}>
        {name} Details
      </Text>

      <Text>Price: Rs. {data.price}</Text>
      <Text>Previous Open: Rs. {data.price - 100}</Text>
      <Text>Previous Close: Rs. {data.price - 50}</Text>

      <Text>Date: 12 March 2026</Text>
      <Text>Time: {data.time}</Text>
    </View>
  );
}
