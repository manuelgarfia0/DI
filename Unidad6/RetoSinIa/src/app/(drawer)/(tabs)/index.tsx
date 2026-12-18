import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import TarjetaProducto from '@/components/TarjetaProducto';

const productos = [
  { id: 'movil', nombre: 'Smartphone Nova X', precio: 699, imagen: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=85' },
  { id: 'auriculares', nombre: 'Auriculares Studio Pro', precio: 189, imagen: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85' },
  { id: 'portatil', nombre: 'Portátil Air 14', precio: 1099, imagen: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=85' },
  { id: 'reloj', nombre: 'Reloj inteligente Pulse', precio: 249, imagen: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85' },
];

export default function Index() {
  const [unidadesCarrito, setUnidadesCarrito] = useState(0);

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <FlatList
        data={productos}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.fila}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <View style={styles.cabecera}>
              <View style={styles.marca}>
                <Text style={styles.eyebrow}>TECNOLOGÍA · BILBAO</Text>
                <Text style={styles.titulo}>Nervión<Text style={styles.tituloAcento}> Tech</Text></Text>
              </View>
              <View style={styles.carrito} accessibilityLabel={`Carrito: ${unidadesCarrito} productos`}>
                <MaterialCommunityIcons name="cart-outline" size={23} color="#007AFF" />
                <Text style={styles.contador}>{unidadesCarrito}</Text>
              </View>
            </View>
            <View style={styles.intro}>
              <View style={styles.introTexto}>
                <Text style={styles.introTitulo}>Lo último, bien elegido.</Text>
                <Text style={styles.introSubtitulo}>Tecnología para cada día.</Text>
              </View>
              <View style={styles.puntoAzul} />
            </View>
            <View style={styles.seccionCabecera}>
              <Text style={styles.seccionTitulo}>Selección de la semana</Text>
              <Text style={styles.seccionCuenta}>0{productos.length} productos</Text>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <TarjetaProducto
            nombre={item.nombre}
            precio={item.precio}
            imagen={item.imagen}
            onAdd={() => setUnidadesCarrito((cantidad) => cantidad + 1)}
          />
        )}
        ItemSeparatorComponent={() => <View style={styles.separador} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  lista: {
    paddingHorizontal: 18,
    paddingBottom: 100,
  },
  cabecera: {
    minHeight: 86,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 6,
    paddingBottom: 16,
  },
  marca: { gap: 3 },
  eyebrow: { color: '#8E8E93', fontSize: 10, fontWeight: '800', letterSpacing: 1.1 },
  titulo: { color: '#1C1C1E', fontSize: 27, fontWeight: '800' },
  tituloAcento: { color: '#007AFF' },
  carrito: {
    minWidth: 54,
    height: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  contador: { color: '#1C1C1E', fontSize: 15, fontWeight: '700' },
  intro: {
    minHeight: 128,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
    paddingHorizontal: 20,
    borderRadius: 30,
    backgroundColor: '#E5F1FF',
  },
  introTexto: { flex: 1, gap: 6 },
  introTitulo: { maxWidth: 235, color: '#1C1C1E', fontSize: 23, fontWeight: '700', lineHeight: 28 },
  introSubtitulo: { color: '#636366', fontSize: 14 },
  puntoAzul: {
    width: 40,
    height: 40,
    marginLeft: 10,
    borderRadius: 20,
    borderWidth: 10,
    borderColor: '#A8D1FF',
    backgroundColor: '#007AFF',
  },
  seccionCabecera: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 13 },
  seccionTitulo: { color: '#1C1C1E', fontSize: 18, fontWeight: '700' },
  seccionCuenta: { color: '#8E8E93', fontSize: 12, fontWeight: '600' },
  fila: { gap: 12 },
  separador: { height: 12 },
});
