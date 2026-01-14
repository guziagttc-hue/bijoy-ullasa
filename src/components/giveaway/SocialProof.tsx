
import Leaderboard from "./Leaderboard";
import Comments from "./Comments";
import type { User, Comment } from "./GiveawayClient";

type SocialProofProps = {
    user: User | null;
    comments: Comment[];
    onPostComment: (text: string) => void;
    totalCommentsBengali: string;
}

export default function SocialProof({ user, comments, onPostComment, totalCommentsBengali }: SocialProofProps) {
  return (
    <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto animate-fade-in">
        <Leaderboard />
        <Comments 
            user={user}
            comments={comments}
            onPostComment={onPostComment}
            totalCommentsBengali={totalCommentsBengali}
        />
    </div>
  )
}
