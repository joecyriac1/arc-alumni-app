
import React from "react";
import { FlatList, View, Text } from "react-native";
import AlumniCard from "./AlumniCard";

export default function AlumniList({ data, onItemPress }) {
  if (!data || data.length === 0) {
    return (
      <View style={{ padding: 20 }}>
        <Text>No alumni match the filters.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <AlumniCard item={item} onPress={onItemPress} />
      )}
      contentContainerStyle={{ padding: 12 }}
    />
  );
}
