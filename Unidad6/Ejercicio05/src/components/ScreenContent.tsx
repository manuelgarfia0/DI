import { StyleSheet, Text, View } from "react-native";

type ScreenContentProps = {
  title: string;
};

export function ScreenContent({ title }: ScreenContentProps) {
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
    padding: 24,
    backgroundColor: "#ffffff",
  },
  title: {
    color: "#20242a",
    fontSize: 28,
    fontWeight: "600",
  },
});