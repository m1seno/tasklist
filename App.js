import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View , TextInput, Button, FlatList, SafeAreaView} from 'react-native';

export default function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const handleSave = () => {
    if (!task) {
      alert('Please enter a task');
      return;
    } else {
      setTasks([task, ...tasks]);
      setTask('');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={{fontSize: 24, marginBottom: 20}}>To-do List</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter a new task"
        onChangeText={text => setTask(text)}
        value={task}
        />
      <View style={{flexDirection: 'row'}}>
      <Button
        title='Add Task'
        onPress={handleSave}
        />
      <Button
        title='Clear Tasks'
        onPress={() => setTasks([])}
        color="red"
      />
      </View>
      <StatusBar style="auto" />
      <FlatList
        style={{width: '90%', marginTop: 20}}
        data={tasks}
        renderItem={
          ({item}) =>
          <View style={styles.listItem}>
          <Text>{item}</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    width: '90%',
    padding: 10
  },
  listItem: {
    backgroundColor: 'lightblue',
    margin: 5,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  }
});
