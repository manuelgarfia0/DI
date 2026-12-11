import { Ionicons } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";

export default function DrawerLayout() {
  return (
    <Drawer
      screenOptions={{
        headerStyle: { backgroundColor: "#ffffff" },
        headerTintColor: "#4b6475",
        headerTitleStyle: { fontWeight: "600" },
        drawerActiveTintColor: "#168bff",
        drawerInactiveTintColor: "#6e7478",
        drawerActiveBackgroundColor: "#cfe6ff",
        drawerLabelStyle: { fontSize: 14 },
        drawerItemStyle: { borderRadius: 22 },
        drawerStyle: { backgroundColor: "#ffffff", width: 240 },
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          title: "Inicio",
          drawerLabel: "Inicio",
          drawerIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={size}
              color={String(color)}
            />
          ),
        }}
      />
      <Drawer.Screen
        name="perfil"
        options={{
          title: "Perfil",
          drawerLabel: "Perfil",
          drawerIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "person" : "person-outline"}
              size={size}
              color={String(color)}
            />
          ),
        }}
      />
      <Drawer.Screen
        name="configuracion"
        options={{
          title: "Configuración",
          drawerLabel: "Configuración",
          drawerIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "settings" : "settings-outline"}
              size={size}
              color={String(color)}
            />
          ),
        }}
      />
    </Drawer>
  );
}