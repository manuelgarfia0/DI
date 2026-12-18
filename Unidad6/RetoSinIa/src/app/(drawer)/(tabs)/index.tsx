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
                <MaterialCommunityIcons name="cart-outline" size={23} color="#172320" />
                <Text style={styles.contador}>{unidadesCarrito}</Text>
              </View>
            </View>
            <View style={styles.intro}>
              <View style={styles.introTexto}>
                <Text style={styles.introTitulo}>Lo último, bien elegido.</Text>
                <Text style={styles.introSubtitulo}>Tecnología para cada día.</Text>
              </View>
              <View style={styles.puntoVerde} />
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
    backgroundColor: '#F6F8F7',
  },
  lista: {
    paddingHorizontal: 18,
    paddingBottom: 22,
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
  eyebrow: { color: '#66736E', fontSize: 10, fontWeight: '800', letterSpacing: 1.1 },
  titulo: { color: '#172320', fontSize: 27, fontWeight: '900' },
  tituloAcento: { color: '#146C5A' },
  carrito: {
    minWidth: 54,
    height: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 10,
    borderRadius: 13,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4EAE8',
  },
  contador: { color: '#172320', fontSize: 15, fontWeight: '800' },
  intro: {
    minHeight: 128,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
    paddingHorizontal: 20,
    borderRadius: 16,
    backgroundColor: '#DDEBE7',
  },
  introTexto: { flex: 1, gap: 6 },
  introTitulo: { maxWidth: 235, color: '#172320', fontSize: 23, fontWeight: '800', lineHeight: 28 },
  introSubtitulo: { color: '#52625C', fontSize: 14 },
  puntoVerde: {
    width: 40,
    height: 40,
    marginLeft: 10,
    borderRadius: 20,
    borderWidth: 10,
    borderColor: '#9CC6B9',
    backgroundColor: '#146C5A',
  },
  seccionCabecera: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 13 },
  seccionTitulo: { color: '#172320', fontSize: 18, fontWeight: '800' },
  seccionCuenta: { color: '#75817C', fontSize: 12, fontWeight: '600' },
  fila: { gap: 12 },
  separador: { height: 12 },
});
