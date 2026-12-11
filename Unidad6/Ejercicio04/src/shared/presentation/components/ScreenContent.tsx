import { StyleSheet, Text, View } from "react-native";

export function ScreenContent({ title }: { title: string }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e3f2fd",
  },
  title: {
    color: "#111111",
    fontSize: 18,
  },
});