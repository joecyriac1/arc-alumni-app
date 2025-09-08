
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Image,
} from "react-native";

export default function AlumniCard({ item, onPress }) {
  const openLink = async (url) => {
    if (!url) return;
    try {
      await Linking.openURL(url);
    } catch (e) {
      console.warn("Cannot open url", e);
    }
  };

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => onPress && onPress(item)}
    >
      <Image source={item.image} style={styles.avatar} resizeMode="cover" />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.meta}>
          {item.batch}
        </Text>
        <Text style={styles.role}>{item.role}</Text>
      </View>

      {item.linkedin ? (
        <TouchableOpacity
          style={styles.linkBtn}
          onPress={() => openLink(item.linkedin)}
        >
          <Text style={styles.linkText}>LinkedIn</Text>
        </TouchableOpacity>
      ) : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    padding: 12,
    marginVertical: 6,
    backgroundColor: "#fff",
    borderRadius: 8,
    elevation: 1,
    alignItems: "center",
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: "#eee",
  },
  info: { flex: 1 },
  name: { fontWeight: "700", fontSize: 16 },
  meta: { color: "#666", marginTop: 2 },
  role: { marginTop: 6 },
  linkBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "#0ea5e9",
    borderRadius: 6,
  },
  linkText: { color: "#fff" },
});
