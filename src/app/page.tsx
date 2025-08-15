"use client";
import AllPostCard from "@/components/AllPostCard";
import Wrapper from "@/components/Wrapper";
import { Post } from "@/generated/prisma";
import { getAllPosts } from "@/utils/dbController";
import { useEffect, useState } from "react";

export default function Home() {
  // ----------------pour afficher tous les posts------------------
  const [allPosts, setAllPosts] = useState<Post[]>([]);
  // la fonction
  const handleAllPosts = async () => {
    try {
      const data = await getAllPosts();
      if (data) {
        setAllPosts(data);
      }
    } catch (error) {
      throw new Error("Impossible d'afficher les posts");
    }
  };
  // le useEffect
  useEffect(() => {
    handleAllPosts();
  }, []);

  return (
    <Wrapper>
      <div className="p-3 h-full">
        <div className="grid md:grid-cols-3 gap-2 p-2 rounded-xl md:h-50 h-1/2 md:overflow-y-auto border border-accent">
          {allPosts.map((post) => (
          <AllPostCard key={post.id} post={post} />
        ))}
        </div>
      </div>
    </Wrapper>
  );
}
