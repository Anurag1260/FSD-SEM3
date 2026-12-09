// Experiment 4: Basic GraphQL API using Express and express-graphql
// Setup: npm init -y && npm install express graphql express-graphql
const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

const schema = buildSchema(`
    type Student {
        id: Int
        name: String
        age: Int
    }
    type Query {
        hello: String
        getStudent: Student
    }
`);

const student = { id: 1, name: "Rahul", age: 21 };

const root = {
    hello: () => "Hello GraphQL!",
    getStudent: () => student
};

const app = express();
app.use("/graphql", graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true
}));

app.listen(4000, () => {
    console.log("GraphQL server running at http://localhost:4000/graphql");
});