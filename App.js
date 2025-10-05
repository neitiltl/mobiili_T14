import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import * as Speech from 'expo-speech';
import { useState } from 'react';

import SegmentedControl from '@react-native-segmented-control/segmented-control';


export default function App() {

  const [text, setText] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0)


  const speak = () => {
    const thingToSay = text;
    Speech.speak(thingToSay);
    setText('');
  };

  return (

    <SafeAreaView style={styles.container}>

      <SegmentedControl style={styles.input}
        values={['En', 'Fi', 'Swe']}
        selectedIndex={selectedIndex}
        onChange={(event) => {
          setSelectedIndex(event.nativeEvent.selectedSegmentIndex);
        }}
      />

      <TextInput style={styles.input}
        autoFocus={true}
        placeholder='Write something'
        onChangeText={text => setText(text)}
        value={text} />

      <View style={styles.speak}>
        <Button title="Speak" onPress={speak}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  input: {
    borderColor: 'gray',
    borderWidth: 2,
    marginBottom: '10'
  },
  speak: {
    textAlign: 'center',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: '10'
  },
});