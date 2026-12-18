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
	tarjeta: {
		flex: 1,
		borderRadius: 28,
		backgroundColor: '#FFFFFF',
		borderWidth: 1,
		borderColor: '#E5E5EA',
		shadowColor: '#1C1C1E',
		shadowOffset: { width: 0, height: 6 },
		shadowOpacity: 0.08,
		shadowRadius: 16,
		elevation: 4,
	},
	imagen: {
		width: '100%',
		height: 126,
		borderTopLeftRadius: 27,
		borderTopRightRadius: 27,
		backgroundColor: '#F2F2F7',
	},
	detalles: { flex: 1, padding: 14 },
	nombre: { minHeight: 38, color: '#1C1C1E', fontSize: 14, fontWeight: '600', lineHeight: 19 },
	precio: { marginTop: 6, marginBottom: 12, color: '#007AFF', fontSize: 17, fontWeight: '700' },
	boton: { marginTop: 'auto', borderRadius: 999, backgroundColor: '#007AFF' },
});
