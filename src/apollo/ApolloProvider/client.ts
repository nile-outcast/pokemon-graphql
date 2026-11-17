import { ApolloClient, InMemoryCache } from '@apollo/client';
import { offsetLimitPagination } from '@apollo/client/utilities';

const pokemonKeyArgs = [
  'where',
  ['id', 'name', 'pokemontypes', 'base_experience', 'pokemonstats', 'pokemonspecy'],
];

const shapeKeyArgs = ['where'];

export const client = new ApolloClient({
  uri: '/v1beta2',
  assumeImmutableResults: true,
  cache: new InMemoryCache({
    typePolicies: {
      Query: {
        fields: {
          pokemon: offsetLimitPagination(pokemonKeyArgs),
          pokemonshape: offsetLimitPagination(shapeKeyArgs),
        },
      },
    },
  }),
});
