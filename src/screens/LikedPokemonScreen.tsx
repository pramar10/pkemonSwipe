import React from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Pressable,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLikedPokemons } from '../context/LikedContext';
import { useNavigation } from '@react-navigation/native';
import { styles } from '../styles/LikedPokemonScreenStyles';
import { SvgUri } from 'react-native-svg';
const { width: SCREEN_WIDTH } = Dimensions.get('window');

const H_PADDING = 18;
const GAP = 18;
const CARD_WIDTH = (SCREEN_WIDTH - H_PADDING * 2 - GAP) / 2;

const LikedPokemonScreen = () => {
  const navigation = useNavigation<any>();
  const { likedPokemons } = useLikedPokemons();

  const renderItem = ({ item }: any) => {
    return (
      <View style={[styles.card, { width: CARD_WIDTH }]}>
        <View style={styles.imageWrap}>
          {item?.image ? (
            <SvgUri uri={item?.image} width={'100%'} height={'100%'} />
          ) : (
            <View style={styles.imagePlaceholder} />
          )}
        </View>
        <Text numberOfLines={1} style={styles.name}>
          {(item?.name ?? '').toUpperCase()}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.topHeader}>
        <Pressable onPress={() => navigation.goBack()}>
          <Image
            source={require('../assets/images/back.png')}
            style={{ width: 23, height: 23 }}
            resizeMode="contain"
          />
        </Pressable>
        <Text>Pokemons</Text>
      </View>
      <View style={styles.header}>
        <Text style={styles.title}>Pokémon you have liked</Text>
        <Text style={styles.heart}>❤️</Text>
      </View>

      {likedPokemons?.length === 0 ? (
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyTitle}>No liked Pokémon yet</Text>
          <Text style={styles.emptySub}>
            Swipe right or tap Like to add them here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={likedPokemons}
          keyExtractor={item => String(item.id)}
          renderItem={renderItem}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

export default LikedPokemonScreen;
