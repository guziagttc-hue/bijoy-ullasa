'use client';

import { useState } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type User = {
  uid: string;
  name: string;
}

type Comment = { 
  name: string; 
  text: string; 
  time: string; 
  participantId: string;
};

type CommentsProps = {
    user: User | null;
    comments: Comment[];
    onPostComment: (text: string) => void;
    totalCommentsBengali: string;
};

export default function Comments({ user, comments, onPostComment, totalCommentsBengali }: CommentsProps) {
  const [commentText, setCommentText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim()) {
      onPostComment(commentText.trim());
      setCommentText('');
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 w-full max-w-lg mx-auto mt-6 mb-12">
      <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
        <MessageCircle className="text-bdGreen" width="20" height="20" /> মন্তব্য করুন ({totalCommentsBengali})
      </h3>
      <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
        <Input
          type="text"
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder={user ? "আপনার মন্তব্য লিখুন..." : "মন্তব্য করতে প্রথমে অংশগ্রহণ করুন"}
          disabled={!user}
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-bdGreen text-sm disabled:bg-gray-100 disabled:cursor-not-allowed h-auto"
        />
        <Button type="submit" id="commentBtn" disabled={!user || !commentText.trim()} className="bg-bdGreen text-white p-2 rounded-lg hover:bg-bdGreenDark disabled:opacity-50 transition-colors cursor-pointer aspect-square">
          <Send width="20" height="20" />
        </Button>
      </form>
      <div id="commentList" className="space-y-4 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
        {comments.map((comment, index) => (
          <div key={index} className="border-b border-gray-100 pb-3 animate-fade-in">
            <div className="flex justify-between items-start mb-1">
              <span className="font-bold text-sm text-gray-800">{comment.name}</span>
              <span className="text-xs text-gray-400">{comment.time}</span>
            </div>
            <p className="text-gray-600 text-sm">{comment.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
