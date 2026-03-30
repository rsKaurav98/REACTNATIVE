import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([
    { id: '1', title: 'Install Expo Go on my phone', done: true },
    { id: '2', title: 'Run the app and scan the QR code', done: false },
    { id: '3', title: 'Edit App.js and see live updates', done: false },
  ]);

  const addTask = () => {
    const trimmedTask = task.trim();

    if (!trimmedTask) {
      return;
    }

    setTasks((currentTasks) => [
      {
        id: Date.now().toString(),
        title: trimmedTask,
        done: false,
      },
      ...currentTasks,
    ]);
    setTask('');
  };

  const toggleTask = (id) => {
    setTasks((currentTasks) =>
      currentTasks.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>FIRST APP</Text>
        <Text style={styles.title}>Pocket Tasks</Text>
        <Text style={styles.subtitle}>
          A tiny task app built with React Native and Expo. Add tasks and tap
          any card to mark it done.
        </Text>
      </View>

      <View style={styles.inputRow}>
        <TextInput
          placeholder="Add a new task"
          placeholderTextColor="#6b7280"
          style={styles.input}
          value={task}
          onChangeText={setTask}
          onSubmitEditing={addTask}
          returnKeyType="done"
        />
        <Pressable style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>Add</Text>
        </Pressable>
      </View>

      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {tasks.map((item) => (
          <Pressable
            key={item.id}
            style={[styles.card, item.done && styles.cardDone]}
            onPress={() => toggleTask(item.id)}
          >
            <View style={[styles.check, item.done && styles.checkDone]}>
              <Text style={styles.checkText}>{item.done ? '✓' : ''}</Text>
            </View>
            <View style={styles.cardTextWrap}>
              <Text style={[styles.cardTitle, item.done && styles.cardTitleDone]}>
                {item.title}
              </Text>
              <Text style={styles.cardHint}>
                {item.done ? 'Completed' : 'Tap to mark as done'}
              </Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3efe7',
    paddingTop: 72,
    paddingHorizontal: 20,
  },
  header: {
    marginBottom: 20,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    color: '#b45309',
    marginBottom: 10,
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#4b5563',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    marginBottom: 18,
  },
  input: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#111827',
  },
  addButton: {
    backgroundColor: '#111827',
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 24,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardDone: {
    backgroundColor: '#d1fae5',
  },
  check: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#d1d5db',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  checkDone: {
    backgroundColor: '#047857',
    borderColor: '#047857',
  },
  checkText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  cardTextWrap: {
    flex: 1,
  },
  cardTitle: {
    width: '100%',
    fontSize: 16,
    color: '#111827',
    fontWeight: '600',
    marginBottom: 4,
  },
  cardTitleDone: {
    textDecorationLine: 'line-through',
    color: '#065f46',
  },
  cardHint: {
    fontSize: 13,
    color: '#6b7280',
  },
});
