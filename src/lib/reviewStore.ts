'use client';

import { Review, Comment } from './types';

const REVIEWS_KEY = 'hongsul_reviews';
const COMMENTS_KEY = 'hongsul_comments';

// ── 리뷰 ──
export function getReviews(): Review[] {
  if (typeof window === 'undefined') return [];
  return JSON.parse(localStorage.getItem(REVIEWS_KEY) || '[]');
}

export function addReview(review: Omit<Review, 'id' | 'createdAt' | 'comments'>): Review {
  const reviews = getReviews();
  const newReview: Review = {
    ...review,
    id: `r-${Date.now()}`,
    createdAt: new Date().toISOString().split('T')[0],
    comments: [],
  };
  reviews.unshift(newReview);
  localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
  return newReview;
}

export function getReviewsByDrinkName(drinkName: string): Review[] {
  return getReviews().filter(r => r.drinkName === drinkName);
}

export function getReviewById(id: string): Review | undefined {
  return getReviews().find(r => r.id === id);
}

export function getReviewsByAuthor(author: string): Review[] {
  return getReviews().filter(r => r.author === author);
}

// ── 댓글 ──
export function getComments(reviewId: string): Comment[] {
  if (typeof window === 'undefined') return [];
  const all = JSON.parse(localStorage.getItem(COMMENTS_KEY) || '{}');
  return all[reviewId] || [];
}

export function addComment(reviewId: string, author: string, content: string): Comment {
  const all = JSON.parse(localStorage.getItem(COMMENTS_KEY) || '{}');
  const newComment: Comment = {
    id: `c-${Date.now()}`,
    author,
    content,
    createdAt: new Date().toISOString().split('T')[0],
  };
  if (!all[reviewId]) all[reviewId] = [];
  all[reviewId].push(newComment);
  localStorage.setItem(COMMENTS_KEY, JSON.stringify(all));
  return newComment;
}

export function getCommentCountByAuthor(author: string): number {
  if (typeof window === 'undefined') return 0;
  const all = JSON.parse(localStorage.getItem(COMMENTS_KEY) || '{}');
  let count = 0;
  for (const comments of Object.values(all) as Comment[][]) {
    count += comments.filter(c => c.author === author).length;
  }
  return count;
}
