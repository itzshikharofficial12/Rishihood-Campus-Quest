import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function QuizScreen({ route, navigation }) {
  const spot = route?.params?.spot || 'Spot';

  // Define question sets per spot
  const messQuestions = [
    {
      q: 'Fuel for champions! 🍲 How many mess halls keep our campus tummies happy?',
      options: ['A) 1', 'B) 2', 'C) 3', 'D) 4'],
      correctIndex: 1, // B) 2
    },
    {
      q: 'Hungry for info before you eat? 🍛 Where can you peek at the Mess menu without leaving your seat?',
      options: ['A) My Newton School', 'B) Rishiverse', 'C) Canvas', 'D) Zomato'],
      correctIndex: 1, // B) Rishiverse
    },
    {
      q: 'Want to grab a plate of yum? 🍽️ Don’t forget this little gem — what is it?',
      options: ['A) Student ID Card', 'B) Mess Menu', 'C) Library Pass', 'D) Aadhaar Card'],
      correctIndex: 0, // A) Student ID Card
    },
    {
      q: 'Skipping this meal is a crime against your stomach! Which one can’t you ever skip? ',
      options: ['A) Breakfast', 'B) Lunch', 'C) Snacks', 'D) Dinner'],
      correctIndex: 0, // A) Breakfast
    },
  ];

  const defaultQuestions = [
    {
      q: `This is a sample quiz for ${spot}.`,
      options: ['Option A', 'Option B', 'Option C'],
      correctIndex: 1,
    },
  ];

  const questions = spot === 'Mess' ? messQuestions : defaultQuestions;

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState(null);
  const [score, setScore] = useState(0);

  const current = questions[index];

  const onSelect = (i) => {
    setSelected(i);
    if (current.correctIndex === null) {
      setResult('Recorded');
    } else if (i === current.correctIndex) {
      setResult('Correct!');
      setScore((s) => s + 1);
    } else {
      setResult('Wrong!');
    }
  };

  const onNext = () => {
    if (index < questions.length - 1) {
      setIndex(index + 1);
      setSelected(null);
      setResult(null);
    } else {
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quiz for {spot}</Text>
      <Text style={styles.subtitle}>{current.q}</Text>

      <View style={styles.options}>
        {current.options.map((opt, idx) => (
          <TouchableOpacity
            key={`${index}-${opt}`}
            onPress={() => onSelect(idx)}
            activeOpacity={0.8}
            style={[styles.option, selected === idx && styles.optionSelected]}
          >
            <Text style={[styles.optionText, selected === idx && styles.optionTextSelected]}>
              {opt}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {result && (
        <Text style={[styles.result, result === 'Correct!' ? styles.correct : result === 'Wrong!' ? styles.wrong : null]}>
          {result}
        </Text>
      )}

      <View style={{ marginTop: 10, alignItems: 'center' }}>
        <Text style={{ color: '#666' }}>Q{index + 1} / {questions.length} • Score: {score}</Text>
        <TouchableOpacity
          onPress={onNext}
          disabled={selected === null}
          style={[styles.nextBtn, selected === null && { opacity: 0.6 }]}
        >
          <Text style={{ color: '#fff', fontWeight: '800' }}>{index < questions.length - 1 ? 'Next' : 'Finish'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: { fontSize: 22, fontWeight: '800', textAlign: 'center', marginTop: 10, color: '#111' },
  subtitle: { fontSize: 14, textAlign: 'center', color: '#444', marginVertical: 10 },
  options: { marginTop: 20 },
  option: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: '#fafafa',
  },
  optionSelected: {
    backgroundColor: '#e6f7ff',
    borderColor: '#91d5ff',
  },
  optionText: { fontSize: 16, color: '#111', fontWeight: '600' },
  optionTextSelected: { color: '#0050b3' },
  result: { fontSize: 18, fontWeight: '800', textAlign: 'center', marginTop: 20 },
  correct: { color: 'green' },
  wrong: { color: 'red' },
  nextBtn: { marginTop: 10, backgroundColor: '#0080ff', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10 },
});
