import { useNavigation } from '@react-navigation/native';
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../styles/WelcomeScreen';

const WelcomeScreen = () => {
  const navigation = useNavigation<any>();
  const onPressLetsGo = () => {
  navigation.navigate('pokemon');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={[styles.cardBase, styles.cardShadow, styles.cardFront]}>
        <View style={styles.heartWrapper}>
          <View style={styles.heartCircle}>
            <Text style={styles.heartText}>♥</Text>
          </View>
        </View>
        <View style={styles.content}>
          <Text style={[styles.title]}>How to Play PokéSwipe</Text>
          <View style={styles.instructions}>
            <Text style={styles.instructionText}>
              Pokémon appear one at a time
            </Text>
            <Text style={styles.instructionText}>
              Choose “Like” or “Dislike”
            </Text>
            <Text style={styles.instructionText}>Build your favorite team</Text>
          </View>
          {/* Button */}
          <TouchableOpacity
            style={styles.buttonWrapper}
            activeOpacity={0.8}
            onPress={onPressLetsGo}
          >
            <View style={styles.button}>
              <Text style={styles.buttonText}>Let&apos;s Go!</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default WelcomeScreen;
