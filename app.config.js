import 'dotenv/config';

export default {
  expo: {
    name: 'YourApp',
    slug: 'your-app',
    extra: {
      omdbApiKey: process.env.OMDB_API_KEY,
    },
  },
};
