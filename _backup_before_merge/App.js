//src/App.js
import React, {useState} from 'react';
import {View} from 'react-native';
import ShapeQuiz from './ShapeQuiz';
import AnimalQuiz from './AnimalQuiz';

export default function App(){
    const [question,setQuestion] = useState('Shape');

    return (
        <View style = {{flex:1}}>
            {question === 'shape' && <ShapeQuiz onNext={() => setQuestion('animal')} />}

            {question === 'animal' && (
                <AnimalQuiz
                    onPrev={() => setQuestion('shape')}
                    onNext={() => {
                    }}
                />
            )}
        </View>
    );
}