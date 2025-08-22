import { Image, StyleSheet, Text, TextInput, View, Button, ScrollView } from 'react-native';


export default function App() {

  return (
<ScrollView contentContainerStyle={styles.container}>
    <View style={styles.container}>
      <Text style={styles.title}>Hello, Expo!</Text>
      <Image source={{ uri: 'https://picsum.photos/300' }}
        style={styles.image}
      />
      <TextInput placeholder="Digite algo" style={styles.input} />
      <Button title="Enviar" onPress={() => alert('Botão clicado!')} />
      <View style={{ flexDirection: 'row', marginTop: 24 }}>
        <View style={[styles.box, { backgroundColor: '#f66' }]} />

        <View style={[styles.box, { backgroundColor: '#6f6' }]} />

        <View style={[styles.box, { backgroundColor: '#66f' }]} />

      </View>
    </View>
</ScrollView>
  );

}


const styles = StyleSheet.create({

  container: {

    flex: 1,

    justifyContent: 'center',

    alignItems: 'center',

    backgroundColor: '#fff',

  },

  image: {
    height: 400,
    width: 200,
    borderRadius: 300,
    marginTop: 16
  },

  title: {

    fontSize: 24,

    fontWeight: '600',

  },

  input: {

    borderWidth: 1,

    borderColor: '#ccc',

    borderRadius: 8,

    paddingHorizontal: 12,

    height: 44,

    marginTop: 16,

  },
  box: {

    width: 60,

    height: 60,

    borderRadius: 8,

    marginHorizontal: 4,

  },


});