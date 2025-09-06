import { combineReducers } from 'redux';
import counterReducer from './counterReducer';
import postsReducer from './postsReducer'; // Import postsReducer

const rootReducer = combineReducers({
  counter: counterReducer,
  posts: postsReducer, // Add postsReducer to the rootReducer
});

export default rootReducer;