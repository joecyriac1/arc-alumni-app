// App.js
import React, { useMemo, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  StatusBar,
  TextInput,
  Modal,
  Image,
  TouchableOpacity,
  Linking,
} from "react-native";
import { alumniList } from "./src/data/alumniList";
import SortBar from "./src/components/SortBar";
import AlumniList from "./src/components/AlumniList";

export default function App() {
  const [selectedBranch, setSelectedBranch] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const branches = useMemo(() => {
    const set = new Set(alumniList.map((a) => a.branch).filter(Boolean));
    return Array.from(set).sort();
  }, []);

  const filtered = useMemo(() => {
    return alumniList
      .filter((a) =>
        selectedBranch === "All" ? true : a.branch === selectedBranch
      )
      .filter((a) => a.name.toLowerCase().includes(search.toLowerCase()))
      .sort((x, y) => x.name.localeCompare(y.name));
  }, [selectedBranch, search]);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.title}>Arc Alumni</Text>
        <Text style={styles.subtitle}>Search, filter by branch</Text>
      </View>

      <View style={styles.searchWrap}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name..."
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <SortBar
        branches={branches}
        selectedBranch={selectedBranch}
        onSelectBranch={setSelectedBranch}
      />

      <AlumniList data={filtered} onItemPress={(item) => setSelected(item)} />

      <Modal visible={!!selected} animationType="slide" transparent>
        <View style={modalStyles.overlay}>
          <View style={modalStyles.card}>
            {selected && (
              <>
                <Image source={selected.image} style={modalStyles.avatar} />
                <Text style={modalStyles.name}>{selected.name}</Text>
                <Text style={modalStyles.meta}>
                  {selected.batch} 
                </Text>
                <Text style={modalStyles.role}>{selected.role}</Text>

                <View style={{ flexDirection: "row", marginTop: 12 }}>
                  {selected.linkedin ? (
                    <TouchableOpacity
                      style={[modalStyles.btn, { backgroundColor: "#0ea5e9" }]}
                      onPress={() => {
                        try {
                          Linking.openURL(selected.linkedin);
                        } catch (e) {
                          console.warn(e);
                        }
                      }}
                    >
                      <Text style={modalStyles.btnText}>Open LinkedIn</Text>
                    </TouchableOpacity>
                  ) : null}

                  <TouchableOpacity
                    style={[
                      modalStyles.btn,
                      { backgroundColor: "#e5e7eb", marginLeft: 8 },
                    ]}
                    onPress={() => setSelected(null)}
                  >
                    <Text style={[modalStyles.btnText, { color: "#111" }]}>
                      Close
                    </Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f3f4f6" },
  header: { padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "700" },
  subtitle: { color: "#666", marginTop: 4 },
  searchWrap: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#fff",
  },
  searchInput: {
    backgroundColor: "#f1f5f9",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
});

const modalStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "86%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 18,
    alignItems: "center",
  },
  avatar: { width: 120, height: 120, borderRadius: 12, marginBottom: 12 },
  name: { fontSize: 18, fontWeight: "700" },
  meta: { color: "#666", marginTop: 4 },
  role: { marginTop: 8, textAlign: "center" },
  btn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  btnText: { color: "#fff" },
});
