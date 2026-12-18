import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';

type Props = {
    titulo: string;
    onPress: () => void;
    variante?: 'primario' | 'secundario';
    style?: StyleProp<ViewStyle>;
};

export default function BotonPersonalizado({ titulo, onPress, variante = 'primario', style }: Props) {
    const esPrimario = variante === 'primario';

    return (
        <Pressable
            accessibilityRole="button"
            onPress={onPress}
            style={({ pressed }) => [
                styles.boton,
                esPrimario ? styles.primario : styles.secundario,
                pressed && styles.presionado,
                style,
            ]}
        >
            <Text style={[styles.texto, !esPrimario && styles.textoSecundario]}>{titulo}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    boton: {
        minHeight: 44,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 999,
    },
    primario: { backgroundColor: '#007AFF' },
    secundario: { borderWidth: 1, borderColor: '#D1D1D6', backgroundColor: '#FFFFFF' },
    presionado: { opacity: 0.78, transform: [{ scale: 0.98 }] },
    texto: { color: '#FFFFFF', fontSize: 13, fontWeight: '700', textAlign: 'center' },
    textoSecundario: { color: '#007AFF' },
});