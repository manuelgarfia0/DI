import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function Profile() {
	return (
		<SafeAreaView style={styles.safeArea} edges={['bottom']}>
			<View style={styles.contenido}>
				<Text style={styles.eyebrow}>TU ESPACIO</Text>
				<Text style={styles.titulo}>Perfil</Text>
				<View style={styles.perfil}>
					<Image
						source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=85' }}
						style={styles.avatar}
						accessibilityLabel="Avatar de usuario"
					/>
					<Text style={styles.nombre}>Alex Moreno</Text>
					<Text style={styles.correo}>alex.moreno@example.com</Text>
					<View style={styles.divisor} />
					<View style={styles.bienvenidaIcono}>
						<MaterialCommunityIcons name="hand-wave-outline" size={23} color="#007AFF" />
					</View>
					<Text style={styles.bienvenida}>Bienvenido a tu perfil</Text>
					<Text style={styles.descripcion}>Aquí encontrarás tus datos y preferencias de compra.</Text>
				</View>
			</View>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	safeArea: { flex: 1, backgroundColor: '#F2F2F7' },
	contenido: { flex: 1, padding: 22 },
	eyebrow: { marginTop: 20, color: '#8E8E93', fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
	titulo: { marginTop: 5, marginBottom: 28, color: '#1C1C1E', fontSize: 30, fontWeight: '800' },
	perfil: {
		alignItems: 'center',
		paddingHorizontal: 22,
		paddingTop: 30,
		paddingBottom: 28,
		borderRadius: 30,
		backgroundColor: '#FFFFFF',
		borderWidth: 1,
		borderColor: '#E5E5EA',
		shadowColor: '#1C1C1E',
		shadowOffset: { width: 0, height: 6 },
		shadowOpacity: 0.07,
		shadowRadius: 16,
		elevation: 3,
	},
	avatar: { width: 104, height: 104, marginBottom: 16, borderRadius: 52, backgroundColor: '#E5F1FF' },
	nombre: { color: '#1C1C1E', fontSize: 22, fontWeight: '700' },
	correo: { marginTop: 5, color: '#636366', fontSize: 14 },
	divisor: { width: '100%', height: 1, marginVertical: 24, backgroundColor: '#E5E5EA' },
	bienvenidaIcono: {
		width: 48,
		height: 48,
		alignItems: 'center',
		justifyContent: 'center',
		marginBottom: 12,
		borderRadius: 999,
		backgroundColor: '#E5F1FF',
	},
	bienvenida: { color: '#1C1C1E', fontSize: 18, fontWeight: '700', textAlign: 'center' },
	descripcion: { maxWidth: 260, marginTop: 8, color: '#636366', fontSize: 14, lineHeight: 21, textAlign: 'center' },
});
