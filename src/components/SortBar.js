
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function SortBar({ branches, selectedBranch, onSelectBranch }) {
  return (
    <View style={styles.container}>
      <View style={styles.pickerWrap}>
        <Text style={styles.pickerLabel}>Branch:</Text>
        <View style={styles.pickerBox}>
          <Picker
            selectedValue={selectedBranch}
            onValueChange={(val) => onSelectBranch(val)}
            mode="dropdown"
          >
            <Picker.Item label="All" value="All" />
            {branches.map((b) => (
              <Picker.Item key={b} label={b} value={b} />
            ))}
          </Picker>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12, backgroundColor: "#fff" },
  pickerWrap: { flexDirection: "row", alignItems: "center" },
  pickerLabel: { marginRight: 8 },
  pickerBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    overflow: "hidden",
  },
});
