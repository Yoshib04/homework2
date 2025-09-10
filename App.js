import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image 
          source={{uri: "https://media.discordapp.net/attachments/913139317474488440/1415381655706931270/IMG_8340.jpg?ex=68c30063&is=68c1aee3&hm=9e4aa7f5d0fd004b0e48c9f9cee8a4b84e243a7b1c851c71c519dd66de8ecaaa&=&format=webp&width=1423&height=800"}} 
          style={styles.avatar}
        />
        <Text style={styles.title}>Yonni B</Text>
        <Text style={styles.tagline}>Hey I'm Yonni and I play games and code stuff somtimes.</Text>
        <View style={styles.funFactsContainer}>
          <Text style={styles.funFact}>• I play for one of the esport teams for the school.</Text>
          <Text style={styles.funFact}>• I work for ANW (American Ninja Warrior).</Text>
          <Text style={styles.funFact}>• I have a license to teach archery and rock climbing.</Text>
        </View>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#90ee90',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 5,
    width: '90%',
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  tagline: {
    fontSize: 18,
    color: 'gray',
    marginBottom: 15,
    display: 'flex',
    textAlign: 'center',
  },
  funFactsContainer: {
    marginTop: 10,
  },
  funFact: {
    fontSize: 14, 
    color: 'gray',
    marginTop: 5,
  }
});
