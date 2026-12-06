import { Drawer } from "expo-router/drawer";

export default function RootLayout() {
  return (
    <Drawer>
      <Drawer.Screen name="index" options={{ title: "Calculator" }} />
      <Drawer.Screen name="about" options={{ title: "About", headerShown: false }} />
    </Drawer>
  );
}
