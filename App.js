import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

const contacts = ["Campus Security", "Health Center", "Student Affairs"];

export default function App() {
  const [report, setReport] = useState("");
  const [sentReports, setSentReports] = useState([]);

  function submitReport() {
    if (!report.trim()) return;
    setSentReports(current => [{ text: report.trim(), status: "Received" }, ...current]);
    setReport("");
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.kicker}>Campus care</Text>
        <Text style={styles.title}>Safety Companion</Text>
        <View style={styles.routeCard}>
          <Text style={styles.routeTitle}>Safe route status</Text>
          <Text style={styles.routeStatus}>Main Library to Hostel A: Clear</Text>
        </View>
        <TextInput
          multiline
          placeholder="Describe a safety concern..."
          value={report}
          onChangeText={setReport}
          style={styles.input}
        />
        <Pressable onPress={submitReport} style={styles.button}>
          <Text style={styles.buttonText}>Submit report</Text>
        </Pressable>
        <Text style={styles.sectionTitle}>Emergency contacts</Text>
        {contacts.map(contact => <Text key={contact} style={styles.contact}>{contact}</Text>)}
        <Text style={styles.sectionTitle}>Recent reports</Text>
        {sentReports.map((item, index) => (
          <View key={`${item.text}-${index}`} style={styles.report}>
            <Text style={styles.reportText}>{item.text}</Text>
            <Text style={styles.reportStatus}>{item.status}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f7fafc" },
  content: { padding: 24, gap: 14 },
  kicker: { color: "#7c3aed", fontWeight: "900", textTransform: "uppercase" },
  title: { color: "#111827", fontSize: 38, fontWeight: "900" },
  routeCard: { backgroundColor: "#111827", borderRadius: 12, padding: 20 },
  routeTitle: { color: "#94a3b8", fontWeight: "800" },
  routeStatus: { color: "white", fontSize: 20, fontWeight: "900", marginTop: 8 },
  input: {
    backgroundColor: "white",
    borderColor: "#d9e2ef",
    borderRadius: 12,
    borderWidth: 1,
    minHeight: 110,
    padding: 16,
    textAlignVertical: "top"
  },
  button: { alignItems: "center", backgroundColor: "#0f766e", borderRadius: 12, padding: 16 },
  buttonText: { color: "white", fontWeight: "900" },
  sectionTitle: { color: "#111827", fontSize: 18, fontWeight: "900", marginTop: 10 },
  contact: { backgroundColor: "#e9d5ff", borderRadius: 10, color: "#4c1d95", padding: 14, fontWeight: "800" },
  report: { backgroundColor: "white", borderRadius: 10, padding: 14 },
  reportText: { color: "#111827", fontWeight: "700" },
  reportStatus: { color: "#0f766e", fontWeight: "900", marginTop: 6 }
});
