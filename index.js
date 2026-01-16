import typeDefs from './schema.js';
import resolvers from './resolvers.js';
import { makeExecutableSchema } from '@graphql-tools/schema';



import express from 'express';
import { graphqlHTTP } from 'express-graphql';

const app = express();

const exec = makeExecutableSchema({
  typeDefs,
  resolvers
});

app.use('/graphql', graphqlHTTP({
  schema: exec,
  graphiql: true,
}));

// Lancement du serveur
app.listen(4000, () => console.log('Serveur GraphQL lancé sur http://localhost:4000/graphql'));