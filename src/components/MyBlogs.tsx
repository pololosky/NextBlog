"use client";
import { Post } from "@/generated/prisma";
import { createBlog, getUserPosts } from "@/utils/dbController";
import { useUser } from "@clerk/nextjs";
import confetti from "canvas-confetti";
import { NotebookPen } from "lucide-react";
import React, { useEffect, useState } from "react";
import PostCard from "./PostCard";

const MyBlogs = () => {
  const { user } = useUser();
  const email = user?.primaryEmailAddress?.emailAddress;

  // ------------- Gestion de la creation d'un post ---------------------------------------------------
  // pour le titre
  const [title, setTitle] = useState("");
  // pour voir si le titre du post est valid et son useEffect
  const [isValid, setIsValid] = useState(true);
  useEffect(() => {
    setIsValid(title.length <= 50);
  }, [title]);
  // pour modifier le titre
  const handleCreatePost = async () => {
    if (user?.primaryEmailAddress?.emailAddress) {
      await createBlog(user.primaryEmailAddress.emailAddress, title);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        zIndex: 9999,
      });
      handleGetPosts();
      //
      setTitle("");
    }
  };

  // ------------------- Pour afficher les posts
  // pour les posts et les posts initiaux
  const [posts, setPosts] = useState<Post[]>([]);
  const [initialPosts, setInitialPosts] = useState<Post[]>([]);
  // la fonction pour afficher les posts
  const handleGetPosts = async () => {
    try {
      if (email) {
        const data = await getUserPosts(email);
        if (data) {
          setInitialPosts(data);
          setPosts(data);
        }
      }
    } catch (error) {
      throw new Error("okpo");
    }
  };
  // le useEffect pour afficher les post a chaque actualisation
  useEffect(() => {
    handleGetPosts();
  }, [email]);

  return (
    <div>
      {/* Open the modal using document.getElementById('ID').showModal() method */}
      <div className="grid md:grid-cols-3 gap-3">
        <div
          className="border border-accent md:p-0 p-5 cursor-pointer rounded-lg flex flex-col justify-center items-center gap-2"
          onClick={() => {
            const modal = document.getElementById(
              "my_modal_1"
            ) as HTMLDialogElement | null;
            if (modal) {
              modal.showModal();
            }
          }}
        >
          <div className="bg-accent md:p-2 p-1 rounded-full">
            <NotebookPen className="md:w-6 w-4" />
          </div>
          <h2 className="text-2xl font-bold">Create new blog</h2>
        </div>
        {posts.map((post) => (
          <PostCard post={post} key={post.id} />
        ))}
      </div>
      <dialog id="my_modal_1" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Give a name to your blog</h3>
          <div>
            <input
              type="text"
              className="input input-accent rounded-lg w-full"
              value={title}
              id="titleInput"
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="modal-action">
            <form method="dialog">
              {/* if there is a button in form, it will close the modal */}
              <button
                className="btn w-full btn-accent rounded-lg"
                disabled={!isValid || title == ""}
                onClick={handleCreatePost}
              >
                Create
              </button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default MyBlogs;
