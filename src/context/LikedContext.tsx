import { createContext, useContext, useState } from 'react';

const LikedContext = createContext();
export const LikedProvider = ({ children }) => {
  const [likedPokemons, setLikedPokemons] = useState([]);

  const addToLiked = newLiked => {
    setLikedPokemons([...likedPokemons, newLiked]);
  };

  return (
    <LikedContext.Provider
      value={{ addToLiked, likedPokemons}}
    >
      {children}
    </LikedContext.Provider>
  );
};

export const useLikedPokemons = () => useContext(LikedContext);
