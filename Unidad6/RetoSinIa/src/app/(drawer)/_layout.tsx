import { Drawer } from 'expo-router/drawer';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function DrawerLayout() {
  return (
    <Drawer
      screenOptions={{
        headerStyle: { backgroundColor: '#F6F8F7' },
        headerTintColor: '#172320',
        headerTitleStyle: { fontWeight: '800' },
        drawerActiveTintColor: '#146C5A',
        drawerInactiveTintColor: '#596561',
        drawerActiveBackgroundColor: '#E5F1ED',
        drawerLabelStyle: { fontSize: 15, fontWeight: '600' },
        drawerItemStyle: { borderRadius: 10 },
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
