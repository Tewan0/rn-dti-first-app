//rnfs
import { HelloWave } from "@/components/hello-wave";
import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View>
      <Text style={styles.Text}>
        Welcome to the app! <HelloWave />{" "}
      </Text>
      <Text style={styles.Text2}>Hello</Text>
      <Link href="/about" style={styles.zz}>
        ไปหน้า about
      </Link>
      <Link href="/contact" style={styles.zz}>
        ไปหน้า contact
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  Text: {
    fontSize: 25,
    color: "blue",
    textAlign: "center",
    marginTop: "80%",
    fontWeight: "bold",
  },
  Text2: {
    fontSize: 25,
    color: "green",
    textAlign: "center",
    marginTop: 20,
    fontWeight: "bold",
  },
  zz: {
    backgroundColor: "transparent",
    fontSize: 20,
    color: "purple",
    textAlign: "center",
    marginTop: 20,
    fontWeight: "bold",
    padding: 15,
    borderWidth: 2,
    borderColor: "black",
    borderRadius: 10,
    marginHorizontal: 80,
  },
});
