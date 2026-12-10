import React, { useState } from 'react';
import { View } from 'react-native';
import { viewStyles } from '../Styles';
import Title from './Title';
import UserInfo from './UserInfo';

const Login = ({ onLogin }) => {
  const [id, setId] = useState('');
  const [pw, setPw] = useState('');
  const [error, setError] = useState(false);

  const _onLogin = () => {
    if (id && pw) {
      setError(false);
      onLogin(); 
    } else {
      setError(true);
    }
  };

  return (
    <View style={viewStyles.login}>
      <Title text="로그인" />
      <UserInfo
        id={id} pw={pw}
        onChangeId={text => setId(text)} onChangePw={text => setPw(text)}
        onLogin={_onLogin} error={error}
      />
    </View>
  );
};

export default Login;