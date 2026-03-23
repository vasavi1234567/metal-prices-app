import React from "react";
import { TouchableOpacity, Text, View } from "react-native";

export default function MetalCard({ name, data, loading, error, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: "#ffffff",
        padding: 15,
        borderRadius: 12,
        margin: 10,
      }}
    >
      <Text style={{ fontSize: 16, fontWeight: "bold" }}>{name}</Text>

      {loading && <Text style={{ marginTop: 5 }}>Loading...</Text>}

      {error && (
        <Text style={{ color: "red", marginTop: 5 }}>Something went wrong</Text>
      )}

      {data && (
        <View style={{ marginTop: 5 }}>
          <Text>Price: Rs. {data.price}</Text>
          <Text style={{ color: "gray", marginTop: 3 }}>
            Updated: {data.time}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}
