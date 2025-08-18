import { Post } from "@/generated/prisma";
import { SquareArrowOutUpRight } from "lucide-react";
import Link from "next/link";
import React from "react";

type InvoiceCardProps = {
  post: Post;
};

const PostCard: React.FC<InvoiceCardProps> = ({ post }) => {
  const getState = () => {
    if (post.published) {
      return <p className="badge badge-info">published</p>;
    } else {
      return <p className="badge badge-neutral">Not published</p>;
    }
  };

  return (
    <div className="border border-accent flex flex-col gap-3 h-auto bg-base-200 p-5 rounded-lg">
      <div className="flex justify-between items-center">
        {getState()}
        <Link href={`/blogs/${post.id}`} className="btn btn-accent rounded-lg">
          Plus
          <SquareArrowOutUpRight />
        </Link>
      </div>
      <div className="flex justify-center">
        <h1 className="text-2xl font-bold text-center">{post.title}</h1>
      </div>
    </div>
  );
};

export default PostCard;
