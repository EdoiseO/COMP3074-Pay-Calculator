import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function About() {
  return (
    <View>
      <Text>About</Text>
      <Text>Full Name</Text>
      <Text>Phillip Onofua</Text>

      <Text>Student ID</Text>
      <Text>101489064</Text>

      <Pressable onPress={() => router.navigate("/")}>
        <Text>Calculator</Text>
      </Pressable>
    </View>
  );
}
