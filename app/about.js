import { router } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function About() {
  return (
    <SafeAreaView style={styles.container}>
      <Text>About</Text>
      <Text>Full Name</Text>
      <Text>Phillip Onofua</Text>

      <Text>Student ID</Text>
      <Text>101489064</Text>

      <Pressable accessibilityRole="button" onPress={() => router.navigate("/")}>
        <Text>Calculator</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 8 },
});
