import React from 'react';
import { View, Text, Image } from 'react-native';

import { styles } from './BatLogoStyles';
import batlogo from '../../../assets/arabha.png';

export function BatLogo() {
  return (
    <>
        <Text style={styles.title}>Password Generator</Text>
        <Image source={batlogo}
        style={{resizeMode:'contain',
            height:180,
            width:500,
        }}/>
    </>
  );
}