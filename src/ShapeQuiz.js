import React, { useState } from 'react';
import { View, StatusBar } from 'react-native';
import { viewStyles } from './Styles';
import { images } from './images';
import Login from './components/Login';
import ShapeProblem from './components/ShapeProblem';
import { useQuiz } from './context/QuizContext';

const direction1 = '△와 ◎와 같은 모양을 찾아 선택해주세요.(중복 선택 가능)';
const direction2 = '☆와 ↗와 같은 모양을 찾아 선택해주세요.(중복 선택 가능)';

const shapes1 = [
  { id: '1', image: images.arrowRightEmpty, answer: false, completed: false },
  { id: '2', image: images.circle, answer: false, completed: false },
  { id: '3', image: images.doubleCircle, answer: true, completed: false },
  { id: '4', image: images.radioSquare, answer: false, completed: false },
  { id: '5', image: images.arrowUp, answer: false, completed: false },
  { id: '6', image: images.arrowUpEmpty, answer: true, completed: false },
  { id: '7', image: images.arrowRight, answer: false, completed: false },
  { id: '8', image: images.radioCircle, answer: false, completed: false },
  { id: '9', image: images.radioSquare, answer: false, completed: false },
];

const shapes2 = [
  { id: '1', image: images.arrowEastSouth, answer: false, completed: false },
  { id: '2', image: images.square, answer: false, completed: false },
  { id: '3', image: images.arrowRightEmpty, answer: false, completed: false },
  { id: '4', image: images.doubleCircle, answer: false, completed: false },
  { id: '5', image: images.arrowEastNorth, answer: true, completed: false },
  { id: '6', image: images.radioSquare, answer: false, completed: false },
  { id: '7', image: images.star, answer: true, completed: false },
  { id: '8', image: images.arrowEastNorth, answer: true, completed: false },
  { id: '9', image: images.starHalf, answer: false, completed: false },
];

const correctAnswers = {
  shape1: true,
  shape2: true,
};

const mix = shapes => {
  const withRandom = shapes.map(item => {
    return { id: item.id, image: item.image, answer: item.answer, random: Math.random() };
  });

  return withRandom.map(item => {
    let position = 0;
    withRandom.map(other => {
      if (other.random < item.random) {
        position = position + 1;
      }
    });
    return { id: item.id, image: item.image, answer: item.answer, position: position, completed: false };
  });
};

const isCorrect = shapes => {
  let correct = true;
  shapes.map(item => {
    if ((item.answer && !item.completed) || (!item.answer && item.completed)) {
      correct = false;
    }
  });
  return correct;
};

const toggle = (shapes, id) => {
  return shapes.map(item => {
    if (item.id === id) {
      return {
        id: item.id,
        image: item.image,
        answer: item.answer,
        position: item.position,
        completed: !item.completed,
      };
    }
    return item;
  });
};

export default function ShapeQuiz({ firstPage, onPrev, onNext }) {
  const [page, setPage] = useState(firstPage || 'login');
  const [problem1, setProblem1] = useState(mix(shapes1));
  const [problem2, setProblem2] = useState(mix(shapes2));
  const [answers, setAnswers] = useState({ shape1: false, shape2: false });
  const { setResult } = useQuiz();

  const setAnswer = (id, value) => {
    const newAnswer = { shape1: answers.shape1, shape2: answers.shape2 };
    newAnswer[id] = value;
    setAnswers(newAnswer);
  };

  const startQuiz = () => {
    setProblem1(mix(shapes1));
    setProblem2(mix(shapes2));
    setAnswers({ shape1: false, shape2: false });
    setPage('shape1');
  };

  const toggleShape1 = id => {
    const newShape = toggle(problem1, id);
    setProblem1(newShape);
    
    const result = isCorrect(newShape);
    setAnswer('shape1', result);
    setResult('shape1', result);
  };

  const toggleShape2 = id => {
    const newShape = toggle(problem2, id);
    setProblem2(newShape);

    const result = isCorrect(newShape);
    setAnswer('shape2', result);
    setResult('shape2', result);
  };

  return (
    <View style={viewStyles.container}>
      <StatusBar barStyle="dark-content" />

      {page === 'login' && <Login onLogin={startQuiz} />}

      {page === 'shape1' && (
        <ShapeProblem
          direction={direction1}
          shapes={problem1}
          onToggle={toggleShape1}
          onPrev={onPrev || (() => setPage('login'))}
          onNext={() => setPage('shape2')}
        />
      )}

      {page === 'shape2' && (
        <ShapeProblem
          direction={direction2}
          shapes={problem2}
          onToggle={toggleShape2}
          onPrev={() => setPage('shape1')}
          onNext={onNext}
        />
      )}
    </View>
  );
}