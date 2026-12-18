import { Drawer } from 'expo-router/drawer';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function DrawerLayout() {
  return (
    <Drawer
      screenOptions={{
        headerStyle: { backgroundColor: '#F2F2F7' },
        headerTintColor: '#1C1C1E',
        headerTitleStyle: { fontWeight: '700' },
        headerShadowVisible: false,
        drawerStyle: { backgroundColor: '#F2F2F7' },
        drawerActiveTintColor: '#007AFF',
        drawerInactiveTintColor: '#636366',
        drawerActiveBackgroundColor: '#E5F1FF',
        drawerLabelStyle: { fontSize: 15, fontWeight: '600' },
        drawerItemStyle: { marginHorizontal: 10, borderRadius: 999 },
      }}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{
          title: 'Nervión Tech',
          drawerLabel: 'Inicio y perfil',
          drawerIcon: ({ color, size }) => <MaterialCommunityIcons name="storefront-outline" color={String(color)} size={size} />,
        }}
      />
      <Drawer.Screen
        name="settings"
        options={{
          title: 'Configuración',
          drawerLabel: 'Configuración',
          drawerIcon: ({ color, size }) => <MaterialCommunityIcons name="tune-variant" color={String(color)} size={size} />,
        }}
      />
    </Drawer>
  );
}
