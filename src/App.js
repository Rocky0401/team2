import React, { useState } from 'react';
import { View } from 'react-native';
import { QuizProvider } from './context/QuizContext';
import Login from './components/Login';
import DateQuiz from './components/DateQuiz';
import AnimalQuiz from './components/AnimalQuiz';
import ShapeQuiz from './ShapeQuiz';
import Result from './components/Result';

export default function App() {
  const [question, setQuestion] = useState('login');

  return (
    <QuizProvider>
      <View style={{ flex: 1 }}>
        {question === 'login' && <Login onLogin={() => setQuestion('date')} />}

        {question === 'date' && <DateQuiz onNext={() => setQuestion('animal')} />}

        {question === 'animal' && (
          <AnimalQuiz
            onPrev={() => setQuestion('date')}
            onNext={() => setQuestion('shape')}
          />
        )}

        {question === 'shape' && (
          <ShapeQuiz
            firstPage="shape1"
            onPrev={() => setQuestion('animal')}
            onNext={() => setQuestion('result')}
          />
        )}

        {question === 'result' && <Result onRetry={() => setQuestion('login')} />}
      </View>
    </QuizProvider>
  );
}
