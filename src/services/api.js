import { POSTS, STORIES, REELS } from '../data/mockData';

const API_URL = 'https://jsonplaceholder.typicode.com';

function mapApiUser(u, index) {
  return {
    id: String(u.id),
    username: u.username.toLowerCase().replace(/\./g, '_'),
    fullName: u.name,
    avatar: `https://i.pravatar.cc/150?img=${(index % 8) + 1}`,
    verified: u.id % 3 === 0,
    followers: u.id * 12340 + 500,
    following: u.id * 87 + 100,
    postsCount: u.id * 45 + 20,
    bio: u.company?.catchPhrase || '',
  };
}

function mapApiPost(post, user, index) {
  return {
    id: `p${post.id}`,
    user,
    image: `https://picsum.photos/seed/api${post.id}/600/600`,
    likes: post.id * 1234 + 100,
    liked: false,
    saved: false,
    caption: post.body,
    comments: [],
    timeAgo: `${(index % 12) + 1}h`,
    location: null,
  };
}

export async function fetchPosts() {
  const [postsRes, usersRes] = await Promise.all([
    fetch(`${API_URL}/posts?_limit=7`),
    fetch(`${API_URL}/users`),
  ]);
  if (!postsRes.ok || !usersRes.ok) throw new Error('API error');
  const [apiPosts, apiUsers] = await Promise.all([postsRes.json(), usersRes.json()]);
  const mappedUsers = apiUsers.map(mapApiUser);
  return apiPosts.map((p, i) => {
    const user = mappedUsers.find((u) => u.id === String(p.userId)) ?? mappedUsers[0];
    return mapApiPost(p, user, i);
  });
}

export async function fetchStories() {
  return STORIES;
}

export async function fetchReels() {
  return REELS;
}
