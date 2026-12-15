import { Drawer } from "expo-router/drawer";
import { Ionicons } from "@expo/vector-icons";

export default function RootLayout() {
  return (
    <Drawer
      screenOptions={{
        drawerActiveTintColor: "#1687f8",
        drawerInactiveTintColor: "#666a70",
        headerTintColor: "#20242a",
      }}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{
          title: "Inicio",
          drawerLabel: "Inicio",
          drawerIcon: ({ color, size }) => (
            <Ionicons
              name="home-outline"
              size={size}
              color={typeof color === "string" ? color : "#666a70"}
            />
          ),
        }}
      />
      <Drawer.Screen
        name="settings"
        options={{
          title: "Configuración",
          drawerLabel: "Configuración",
          drawerIcon: ({ color, size }) => (
            <Ionicons
              name="settings-outline"
              size={size}
              color={typeof color === "string" ? color : "#666a70"}
            />
          ),
        }}
      />
    </Drawer>
  );
}
