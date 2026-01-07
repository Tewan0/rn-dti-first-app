import { StyleSheet, Text, View } from 'react-native'

export default function About() {
  return (
    <View>
      <Text style={styles.aa}>about</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    aa: {
        fontSize: 30,
        color: 'red',
        textAlign: 'center',
        marginTop: 100,
        fontWeight: 'bold'
    }
})