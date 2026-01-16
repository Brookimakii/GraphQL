import { v4 as uuidv4 } from 'uuid';

const users = [
  { id: "1", username: "Alice" },
  { id: "2", username: "Bob" },
  { id: "3", username: "Charlie" }
];

const follows = [
  { followerId: "2", followingId: "1" },
  { followerId: "3", followingId: "1" },
  { followerId: "1", followingId: "2" }
];

const posts = [
  // Top-level post
  { id: "1", content: "Hello world", image: null, authorId: "1", parentId: null },

  // Replies (comments)
  { id: "2", content: "Nice post!", image: null, authorId: "2", parentId: "1" },
  { id: "3", content: "Welcome!", image: null, authorId: "3", parentId: "1" },

  // Reply to a reply
  { id: "4", content: "Thanks!", image: null, authorId: "1", parentId: "2" }
];
const likes = [
  { userId: "2", postId: "1" },
  { userId: "3", postId: "1" }
];

const resolvers = {
    Query: {
        users: () => users,
        user: (_, { id }) => users.find(u => u.id === id),
        posts: () => posts,
        post: (_, { id }) => posts.find(p => p.id === id),
    },

    User: {
        followers: (parent) =>
            follows
                .filter(f => f.followingId === parent.id)
                .map(f => users.find(u => u.id === f.followerId)),

        following: (parent) =>
            follows
                .filter(f => f.followerId === parent.id)
                .map(f => users.find(u => u.id === f.followingId)),

        posts: (parent) =>
            posts.filter(p => p.authorId === parent.id && p.parentId === null),

        posts_w_replies: (parent) =>
            posts.filter(p => p.authorId === parent.id),
    },

    Post: {
        author: (parent) =>
            users.find(u => u.id === parent.authorId),

        likes: (parent) =>
            likes
            .filter(l => l.postId === parent.id)
            .map(l => users.find(u => u.id === l.userId)),

        parent: (parent) =>
            posts.find(p => p.id === parent.parentId) || null,

        replies: (parent) =>
            posts.filter(p => p.parentId === parent.id),
    },

    Mutation: {
        createUser: (_, { username }) => {
            const highestId = users.length > 0
                ? Math.max(...users.map(u => parseInt(u.id)))
                : 0;

            const newId = String(highestId + 1);

            const newUser = { id: newId, username };
            users.push(newUser);
            return newUser;
        },

        createPost: (_, { authorId, content, image, parentId }) => {
            const highestId = posts.length > 0
                ? Math.max(...posts.map(u => parseInt(u.id)))
                : 0;

            const newId = String(highestId + 1);

            const newPost = { id: newId, authorId, content, image: image || null, parentId: parentId || null };
            posts.push(newPost);
            return newPost;
        },

        toggleLike: (_, { postId, userId }) => {
            const existingIndex = likes.findIndex(l => l.postId === postId && l.userId === userId);
            if (existingIndex >= 0) {
                likes.splice(existingIndex, 1); // unlike
            } else {
                likes.push({ postId, userId }); // like
            }
            return posts.find(p => p.id === postId);
        },

        toggleFollow: (_, { followerId, followingId }) => {
            const existingIndex = follows.findIndex(f => f.followerId === followerId && f.followingId === followingId);
            if (existingIndex >= 0) {
                follows.splice(existingIndex, 1); // unfollow
            } else {
                follows.push({ followerId, followingId }); // follow
            }
            return users.find(u => u.id === followerId);
        }
    },
};

export default resolvers;
