import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPosts } from '../services/postService';
import { formatDate } from '../utils/formatDate'; // Import formatDate utility

const PostsPage = () => {
  const dispatch = useDispatch();
  const { posts, loading, error } = useSelector((state) => state.posts);

  useEffect(() => {
    const getPosts = async () => {
      dispatch({ type: 'FETCH_POSTS_REQUEST' });
      try {
        const data = await fetchPosts();
        dispatch({ type: 'FETCH_POSTS_SUCCESS', payload: data });
      } catch (err) {
        dispatch({ type: 'FETCH_POSTS_FAILURE', payload: err.message });
      }
    };
    getPosts();
  }, [dispatch]);

  if (loading) {
    return <div>Loading posts...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h1>Posts</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <p>Date: {formatDate('2023-10-26T10:00:00Z')}</p> {/* Example usage of formatDate */}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PostsPage;