import { StyleSheet, Text, View } from "react-native";

type ScreenContentProps = {
  title: string;
};

export function ScreenContent({ title }: ScreenContentProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.message}>Bienvenido a la página {title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#f2f2f2",
  },
  message: {
    color: "#20242a",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
});