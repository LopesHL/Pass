import React, {useState} from 'react';
import * as Clipboard from 'expo-clipboard';
import { View, Button, Text, Pressable } from 'react-native';

import { styles } from './BatButtoStyle';
import { BatTextInput } from '../BatTextInput/BatTextInput';
import generatePass from '../../services/passwordService';


export function BatButton() {
    const [passwor, setPasswor] = useState('')

    function handleGenerateBotao(){
        let generateToken = generatePass()
        setPasswor(generateToken)
    }

    function handleCopyBotao(){
      Clipboard.setStringAsync(passwor)
    }

  return (
    <>
    <BatTextInput passwor={passwor}/>
       {/**  <Button title='CLICK AQUI' onPress={()=>{console.log("Olá")}} accessibilityLabel='Click em mim'/>*/}
        
    <Pressable style={styles.botao} onPress={handleGenerateBotao}>
        <Text style={styles.text}>🤯 GENERATE</Text>
    </Pressable>

    <Pressable style={styles.botao} onPress={handleCopyBotao}>
        <Text style={styles.text}>🤯 COPY</Text>
    </Pressable>
    
    </>
  );
}