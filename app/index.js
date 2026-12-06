import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { router } from "expo-router";
import { calculatePay } from "../calculatePay";
import { validateInputs } from "../validateInputs";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function App() {
  const [hours, setHours] = useState("");
  const [hourlyRate, setHourlyRate] = useState("");
  const [taxRate, setTaxRate] = useState("");
  const [result, setResult] = useState(null);
  const [errors, setErrors] = useState({});

  function handleCalculate() {
    const messages = validateInputs(hours, hourlyRate, taxRate);
    setErrors(messages);

    const hasErrors = messages.hours || messages.hourlyRate || messages.taxRate;

    if (hasErrors) {
      setResult(null);
      return;
    }
    setResult(calculatePay(hours, hourlyRate, taxRate));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pay Calculator</Text>
      <Text>Enter your hours, rate and tax rate</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Hours Worked</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 40"
          keyboardType="numeric"
          value={hours}
          onChangeText={setHours}
          placeholderTextColor="#999"
        />
      </View>
      {errors.hours && (
        <Text style={{ color: "red", marginTop: 12 }}>{errors.hours}</Text>
      )}

      <View style={styles.row}>
        <Text style={styles.label}>Hourly Rate</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 20.00"
          keyboardType="numeric"
          placeholderTextColor="#999"
          value={hourlyRate}
          onChangeText={setHourlyRate}
        />
      </View>
      {errors.hourlyRate && (
        <Text style={{ color: "red", marginTop: 12 }}>{errors.hourlyRate}</Text>
      )}

      <View style={styles.row}>
        <Text style={styles.label}>Tax rate (%)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 10"
          keyboardType="numeric"
          placeholderTextColor="#999"
          value={taxRate}
          onChangeText={setTaxRate}
        />
      </View>
      {errors.taxRate && (
        <Text style={{ color: "red", marginTop: 12 }}>{errors.taxRate}</Text>
      )}
      <Pressable onPress={handleCalculate} style={styles.button}>
        <Text style={styles.buttonText}>Calculate Pay</Text>
      </Pressable>
      <Pressable onPress={() => router.push("/about")}>
        <Text>About</Text>
      </Pressable>

      {result && (
        <View>
          <Text>Regular pay: ${result.regularPay.toFixed(2)}</Text>
          <Text>Overtime pay: ${result.overtimePay.toFixed(2)}</Text>
          <Text>Total pay: ${result.totalPay.toFixed(2)}</Text>
          <Text>Tax: ${result.tax.toFixed(2)}</Text>
        </View>
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 23,
    fontWeight: "bold",
  },
  row: {
    flexDirection: "row", // side by side instead of stacked
    alignItems: "center", // line the label and box up vertically
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 3,
    marginLeft: 5.5,
    width: 120,
  },
  label: {
    width: 110,
  },
  button: {
    margin: 20,
  },
  buttonText: {
    color: "#000000",
    fontWeight: "bold",
    borderWidth: 1,
    borderRadius: 5,
    padding: 3,
  },
});
