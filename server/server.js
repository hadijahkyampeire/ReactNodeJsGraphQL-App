import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

const users = [
    { id: "1", name: "John Doe", email: "john.doe@example.com", age: 30, isMarried: false },
    { id: "2", name: "Jane Smith", email: "jane.smith@example.com", age: 25, isMarried: true },
    { id: "3", name: "Alice Johnson", email: "alice.johnson@example.com", age: 28, isMarried: false },
];

// Query, Mutation, typeDefs, resolvers would be defined here
// ! on id is to indicate that id is a required field

const typeDefs = `
    type Query {
        getUsers: [User]
        getUserById(id: ID!): User
    }

    type Mutation {
        createUser(name: String!, email: String!, age: Int!, isMarried: Boolean!): User
    }

    type User {
        id: ID
        name: String
        email: String
        age: Int
        isMarried: Boolean}
`;

// Resolvers are functions that tell our api how to deal with the type definitions,queries and mutations
const resolvers = {
    Query: {
        getUsers: () => users,
        getUserById: (parent, args) => {
            // parent enables us to access the result of the previous resolver
            const { id } = args;
            return users.find(user => user.id === id);
        }
    },
    Mutation: {
        createUser: (parent, args) => {
            const { name, email, age, isMarried } = args;
            const newUser = {
                id: String(users.length + 1),
                name,
                email,
                age,
                isMarried
            };
            users.push(newUser);
            return newUser;
        }
    }
};

const server = new ApolloServer({ typeDefs, resolvers });

//listening on port 4000
const { url }  = await startStandaloneServer(server, {
    listen: { port: 4000 },
});
console.log(`🚀  Server ready at: ${url}`);