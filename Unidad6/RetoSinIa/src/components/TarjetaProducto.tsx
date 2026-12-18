import { Image, StyleSheet, Text, View } from 'react-native';
import BotonPersonalizado from './BotonPersonalizado';

type Props = {
	nombre: string;
	precio: number;
	imagen: string;
	onAdd: () => void;
};

export default function TarjetaProducto({ nombre, precio, imagen, onAdd }: Props) {
	return (
		<View style={styles.tarjeta}>
			<Image source={{ uri: imagen }} style={styles.imagen} accessibilityLabel={nombre} />
			<View style={styles.detalles}>
				<Text style={styles.nombre} numberOfLines={2}>{nombre}</Text>
				<Text style={styles.precio}>{precio.toLocaleString('es-ES')} €</Text>
				<BotonPersonalizado titulo="Añadir al carrito" onPress={onAdd} style={styles.boton} />
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	tarjeta: { flex: 1, overflow: 'hidden', borderRadius: 14, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E4EAE8' },
	imagen: { width: '100%', height: 126, backgroundColor: '#E8EFED' },
	detalles: { flex: 1, padding: 12 },
	nombre: { minHeight: 38, color: '#172320', fontSize: 14, fontWeight: '700', lineHeight: 19 },
	precio: { marginTop: 6, marginBottom: 12, color: '#146C5A', fontSize: 17, fontWeight: '800' },
	boton: { marginTop: 'auto' },
});
