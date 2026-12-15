import { Pressable, StyleProp, ViewStyle, Text, StyleSheet } from "react-native";

type Props = {
    titulo: string;
    onPress: () => void;
    variante?: 'primario' | 'secundario';
    style?: StyleProp<ViewStyle>;
}

export default function BotonPersonalizado({
    titulo,
    onPress,
    variante = 'primario',
    style,
}: Props){
    const esPrimario = variante === 'primario';

    return(
        <Pressable
        onPress = {onPress}
        accessibilityRole = "button"
        style={({ pressed }) => [
            styles.boton,
            esPrimario ? styles.primario : styles.secundario,
            pressed && styles.presionado,
            style,
        ]}
        >
            <Text style = {[styles.texto, !esPrimario && styles.textoSecundario]}>{titulo}</Text>
            </Pressable>
    );
}

const styles = StyleSheet.create({
boton:{
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent = 'center',
},
primario: { backroundColor: '#25673B'}
})