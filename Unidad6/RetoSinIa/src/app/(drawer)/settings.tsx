import { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import BotonPersonalizado from '@/components/BotonPersonalizado';

export default function Settings() {
	const [notificaciones, setNotificaciones] = useState(false);
	const [modoOscuro, setModoOscuro] = useState(false);
	const [acercaDe, setAcercaDe] = useState(false);
	const fondo = modoOscuro ? '#172320' : '#F6F8F7';
	const superficie = modoOscuro ? '#24312D' : '#FFFFFF';
	const texto = modoOscuro ? '#F5F8F6' : '#172320';
	const secundario = modoOscuro ? '#B7C3BE' : '#697671';

	const opciones = [
		{ etiqueta: 'Notificaciones', descripcion: 'Novedades y ofertas de la tienda', valor: notificaciones, cambiar: setNotificaciones, icono: 'bell-outline' as const },
		{ etiqueta: 'Modo oscuro', descripcion: 'Ajustar la apariencia de esta pantalla', valor: modoOscuro, cambiar: setModoOscuro, icono: 'moon-waning-crescent' as const },
		{ etiqueta: 'Acerca de TechStore', descripcion: 'Información sobre la aplicación', valor: acercaDe, cambiar: setAcercaDe, icono: 'information-outline' as const },
	];

	return (
		<SafeAreaView style={[styles.safeArea, { backgroundColor: fondo }]} edges={['bottom']}>
			<ScrollView contentContainerStyle={styles.contenido}>
				<Text style={[styles.eyebrow, { color: secundario }]}>PREFERENCIAS</Text>
				<Text style={[styles.titulo, { color: texto }]}>Configuración</Text>
				<View style={[styles.lista, { backgroundColor: superficie, borderColor: modoOscuro ? '#34423D' : '#E4EAE8' }]}>
					{opciones.map((opcion, indice) => (
						<View key={opcion.etiqueta}>
							<View style={styles.fila}>
								<View style={styles.icono}>
									<MaterialCommunityIcons name={opcion.icono} size={21} color="#146C5A" />
								</View>
								<View style={styles.etiquetas}>
									<Text style={[styles.nombre, { color: texto }]}>{opcion.etiqueta}</Text>
									<Text style={[styles.descripcion, { color: secundario }]}>{opcion.descripcion}</Text>
								</View>
								<Switch
									value={opcion.valor}
									onValueChange={opcion.cambiar}
									trackColor={{ false: '#C9D2CE', true: '#78B6A3' }}
									thumbColor={opcion.valor ? '#146C5A' : '#F7F9F8'}
									accessibilityLabel={opcion.etiqueta}
								/>
							</View>
							{indice < opciones.length - 1 && <View style={[styles.divisor, { backgroundColor: modoOscuro ? '#34423D' : '#E9EEEC' }]} />}
						</View>
					))}
				</View>
				<BotonPersonalizado
					titulo="Volver a Inicio"
					variante="secundario"
					onPress={() => router.replace('/(drawer)/(tabs)')}
					style={styles.boton}
				/>
			</ScrollView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	safeArea: { flex: 1 },
	contenido: { padding: 22 },
	eyebrow: { marginTop: 20, fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
	titulo: { marginTop: 5, marginBottom: 24, fontSize: 30, fontWeight: '900' },
	lista: { paddingHorizontal: 16, borderWidth: 1, borderRadius: 14 },
	fila: { minHeight: 78, flexDirection: 'row', alignItems: 'center', gap: 12 },
	icono: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center', borderRadius: 11, backgroundColor: '#E5F1ED' },
	etiquetas: { flex: 1 },
	nombre: { fontSize: 15, fontWeight: '700' },
	descripcion: { marginTop: 4, fontSize: 12 },
	divisor: { height: 1 },
	boton: { marginTop: 24 },
});
