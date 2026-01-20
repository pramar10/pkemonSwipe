import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  PanResponder,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';
import { SvgUri } from 'react-native-svg';
import { useNavigation } from '@react-navigation/native';
import { useLikedPokemons } from '../context/LikedContext';
import { styles } from '../styles/PokemonScreenStyles';
import { Pokemon } from './types';

const PokemonScreen: React.FC = () => {
  const swipe = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const navigation = useNavigation<any>();
  const { addToLiked } = useLikedPokemons();
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const animateDecision = (liked: boolean) => {
    if (isAnimating || isLoading) return;
    setIsAnimating(true);
    Animated.timing(swipe, {
      toValue: { x: liked ? 400 : -400, y: 0 },
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      handleDecision(liked);
      swipe.setValue({ x: 0, y: 0 });
      setIsAnimating(false);
    });
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: Animated.event([null, { dx: swipe.x, dy: swipe.y }], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: (_, gesture) => {
        const threshold = 120;
        if (gesture.dx > threshold) {
          animateDecision(true);
        } else if (gesture.dx < -threshold) {
          animateDecision(false);
        } else {
          Animated.spring(swipe, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: true,
          }).start();
        }
      },
    }),
  ).current;

  const fetchRandomPokemon = async () => {
    try {
      setIsLoading(true);
      const id = Math.floor(Math.random() * 151) + 1;
      const response = await axios.get(
        `https://pokeapi.co/api/v2/pokemon/${id}`,
      );
      const data = response.data;

      const types: string[] = (data.types || []).map((t: any) =>
        String(t.type.name).toUpperCase(),
      );
      const abilities: string[] = (data.abilities || []).map((a: any) =>
        String(a.ability.name).toUpperCase(),
      );
      const tags = [...types.slice(0, 2), ...abilities.slice(0, 2)];
      const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${id}.svg`;
      setPokemon({
        id: String(id),
        name: data.name,
        image,
        tags: tags.length ? tags : ['POKEMON'],
      });
      return { name: data.name, image: image };
    } catch (error) {
      console.error('Failed to fetch Pokémon', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRandomPokemon();
  }, []);

  const handleDecision = async (liked: boolean) => {
    const response = await fetchRandomPokemon();
    if(!liked)addToLiked(response);
  };
  if (!pokemon) {
    return (
      <SafeAreaView style={styles.emptyCont}>
        <Text style={styles.header}>Hold on ...</Text>
        <ActivityIndicator size={40} color={'red'} />
      </SafeAreaView>
    );
  }

  console.log(pokemon)

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.subWrapper}>
        <Text style={styles.header}>PokéSwipe</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('likedpokemonScreen')}
          style={styles.navigation}
        >
          <Text>View Liked</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.subView}>
        <View style={styles.stackContainer}>
          <View style={[styles.cardBase, styles.cardBack2]} />
          <View style={[styles.cardBase, styles.cardBack1]} />
          <Animated.View
            style={[
              styles.cardBase,
              styles.cardFront,
              {
                transform: [
                  { translateX: swipe.x },
                  { translateY: swipe.y },
                  {
                    rotate: swipe.x.interpolate({
                      inputRange: [-150, 0, 150],
                      outputRange: ['-8deg', '0deg', '8deg'],
                      extrapolate: 'clamp',
                    }),
                  },
                ],
              },
            ]}
            {...panResponder.panHandlers}
          >
            <View style={styles.heartWrapper}>
              <View style={styles.heartCircle}>
                <Text style={styles.heartIcon}>♥</Text>
              </View>
            </View>
            <View style={styles.imageWrapper}>
              <SvgUri uri={pokemon?.image} width={'100%'} height={'100%'} />
            </View>
            <Text style={styles.name}>{pokemon?.name.toUpperCase()}</Text>
            <View style={styles.tagRow}>
              {pokemon?.tags.map((tag, index) => (
                <View
                  key={tag + index}
                  style={[
                    styles.tag,
                    index < 2 ? styles.tagType : styles.tagAbility,
                  ]}
                >
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[styles.actionButton, styles.dislikeButton]}
                onPress={() => animateDecision(true)}
              >
                <Text style={styles.dislikeText}>Dislike</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionButton, styles.likeButton]}
                onPress={() => animateDecision(false)}
              >
                <Text style={styles.likeText}>Like</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default PokemonScreen;
