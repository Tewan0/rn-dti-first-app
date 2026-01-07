import { StyleSheet, Text, View } from 'react-native'

export default function Contact() {
  return (
    <View>
      <Text style={styles.wow}>contact</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    wow: {
        fontSize: 30,
        color: 'purple',
        textAlign: 'center',
        marginTop: 100,
        fontWeight: 'bold'
    }
})