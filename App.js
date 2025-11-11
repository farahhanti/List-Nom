import React, { useState } from "react";
import { View, Text, Button, FlatList, StyleSheet } from "react-native";

export default function Index() {
  const [names, setNames] = useState(["Farah","Zakaria","Leila","Ali"]);
  const [count, setCount] = useState(3);

  const addName = () => {
    setNames([...names, `Nom ${count}`]);
    setCount(count + 1);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Liste de noms</Text>

      <FlatList
        data={names}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <Text style={styles.item}>• {item}</Text>}
      />

      <Button title="Ajouter un nom" onPress={addName} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
  item: {
    fontSize: 18,
    marginVertical: 5,
  },
});
