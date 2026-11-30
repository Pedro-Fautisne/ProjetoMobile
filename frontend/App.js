import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={{fontSize: 20, fontWnpeight: "bold"}}>Elemento React</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#505987',
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

