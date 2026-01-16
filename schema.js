import { buildSchema } from 'graphql';

const typeDefs = buildSchema(`
    type User {
        id: ID!
        username: String!
        followers: [User!]!
        following: [User!]!
        posts: [Post!]!
        posts_w_replies: [Post!]!
    }

    type Post {
        id: ID!
        content: String!
        image: String
        author: User!
        likes: [User!]!

        parent: Post
        replies: [Post!]!
    }

    type Query {
        users: [User!]!
        user(id: ID!): User
        posts: [Post!]!
        post(id: ID!): Post
    }

    type Mutation {
        createUser(username: String!): User!
        createPost(authorId: ID!, content: String!, image: String, parentId: ID): Post!
        toggleLike(postId: ID!, userId: ID!): Post!
        toggleFollow(followerId: ID!, followingId: ID!): User!
    }
`);

export default typeDefs;
