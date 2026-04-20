'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { getComments, addComment } from '@/lib/reviewStore';
import { Comment } from '@/lib/types';

export default function CommentSection({ reviewId, initialComments = [] }: { reviewId: string; initialComments?: Comment[] }) {
  const { user } = useAuth();
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [content, setContent] = useState('');

  useEffect(() => {
    const saved = getComments(reviewId);
    if (saved.length > 0) setComments([...initialComments, ...saved]);
  }, [reviewId, initialComments]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    const newComment = addComment(reviewId, user?.nickname || '익명', content.trim());
    setComments(prev => [...prev, newComment]);
    setContent('');
  };

  return (
    <div>
      <h3 className="text-[15px] font-semibold text-gray-200 mb-4">댓글 <span className="text-gray-500 font-normal">{comments.length}</span></h3>
      {comments.length === 0 && <p className="text-[13px] text-gray-600 text-center py-8">첫 댓글을 남겨보세요</p>}
      <div className="space-y-2 mb-5">
        {comments.map(c => (
          <div key={c.id} className="bg-white/[0.02] rounded-xl p-3.5">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[12px] font-medium text-gray-300">{c.author}</span>
              <span className="text-[10px] text-gray-600">{c.createdAt}</span>
            </div>
            <p className="text-[13px] text-gray-400 leading-relaxed">{c.content}</p>
          </div>
        ))}
      </div>
      {user && (
        <form onSubmit={submit} className="card-luxury p-4">
          <textarea placeholder="댓글을 입력하세요..." value={content} onChange={e => setContent(e.target.value)} rows={3}
            className="w-full bg-bg-muted/50 border border-white/[0.06] rounded-xl px-3.5 py-2.5 text-[13px] text-gray-200 placeholder-gray-600 focus:outline-none focus:border-point/30 transition-colors resize-none mb-2" />
          <button type="submit" className="w-full py-2.5 bg-point text-white text-[13px] font-medium rounded-xl active:opacity-80 transition-all">댓글 등록</button>
        </form>
      )}
    </div>
  );
}
