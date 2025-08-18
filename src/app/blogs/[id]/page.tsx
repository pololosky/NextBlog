"use client";
import Wrapper from "@/components/Wrapper";
import { Post } from "@/generated/prisma";
import {
  controlUser,
  deletePost,
  getPostById,
  savePost,
} from "@/utils/dbController";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useUser } from "@clerk/nextjs";
import { Save, Trash } from "lucide-react";
import { useRouter } from "next/navigation";

const page = ({ params }: { params: Promise<{ id: number }> }) => {
  // pour les post et les recuperer
  const [post, setPost] = useState<Post | null>(null);
  const [initialPost, setInitialPost] = useState<Post | null>(null);
  const findPost = async () => {
    try {
      const { id } = await params;
      const data = await getPostById(Number(id));
      if (data) {
        setPost(data);
        setInitialPost(data);
      }
    } catch (error) {
      throw new Error("not find ooo");
    }
  };
  useEffect(() => {
    findPost();
  }, []);

  // --------------------------pour sauvegarder--------------------------
  const [isSave, setIsSave] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  // un useEfffect qui permettra de voir si le post initial est toujours le meme que le post en cours
  useEffect(() => {
    setIsSave(JSON.stringify(post) === JSON.stringify(initialPost));
  }, [post, initialPost]);
  // la fonction pour sauvegarder les post
  const handleSave = async () => {
    if (!post) return;
    setIsLoading(true);
    try {
      await savePost(post);
      const updatedPost = await getPostById(post.id);
      if (updatedPost) {
        setInitialPost(updatedPost);
        setPost(updatedPost);
      }
    } catch (error) {
      throw new Error("can't save propely the post");
    } finally {
      setIsLoading(false);
    }
  };
  // la fonction pour modifier les inputs
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    field: string
  ) => {
    if (post) {
      setPost({ ...post, [field]: e.target.value });
    }
  };
  // pour le checked
  const handleCheckChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (post) {
      setPost({ ...post, published: e.target.checked });
    }
  };

  // ---------------pour supprimer les post ---------------------
  const route = useRouter();
  const handleDeletePost = async () => {
    if (post && window.confirm("do you realy want to delete this post?")) {
      await deletePost(post);
      route.push("/blogs");
    }
  };

  // on vas controller l'utilisateur
  // const { user } = useUser();
  // const email = user?.primaryEmailAddress?.emailAddress;
  // // le useState
  // const [isChecked, setIsChecked] = useState(false);
  // const chechUser = async () => {
  //   if (email) {
  //     const check = await controlUser(Number(2), email);
  //     return check;
  //   } else {
  //     throw new Error("c'est doit email soit id");
  //   }
  // };
  // useEffect(() => {
  //   const checkAsync = async () => {
  //     const checked = await chechUser();
  //     setIsChecked(!!checked);
  //   };
  //   checkAsync();
  // }, []);

  // si le post n'exist pas
  if (!post) {
    return (
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content text-center flex-col">
          <Image width={250} height={250} alt="" src={"/postNotFound.svg"} />
          <h1 className="text-3xl mt-3 mb-3 font-bold">
            This post does'nt exist
          </h1>
          <Link href={"/blogs"} className="btn btn-accent rounded-lg text-2xl">
            Return
          </Link>
        </div>
      </div>
    );
  }

  return (
    <Wrapper>
      <div className="p-3">
        <div className="p-5 flex flex-col gap-3 ">
          <div className="flex justify-between items-center">
            <div className="flex justify-center gap-2 items-center p-2 rounded-lg bg-base-200 border-accent border-2">
              <p>Pubished</p>
              {/* le published */}
              <input
                type="checkbox"
                checked={post.published}
                onChange={(e) => {
                  handleCheckChange(e);
                }}
                className="toggle toggle-sm ml-2"
              />
            </div>
            <div className="flex justify-center gap-2 items-center">
              {/* save button */}
              <button
                disabled={isSave}
                onClick={handleSave}
                className="btn btn-accent rounded-lg"
              >
                {isLoading ? (
                  <span className="loading loading-dots loading-xl"></span>
                ) : (
                  <p className="flex justify-center items-center gap-1">
                    save <span className="md:flex hidden">Post</span>
                  </p>
                )}
                <Save />
              </button>
              {/* delete button */}
              <button
                className="btn btn-warning rounded-lg"
                onClick={handleDeletePost}
              >
                <p className="md:flex hidden">delete Post</p>
                <Trash />
              </button>
            </div>
          </div>
          <div className="bg-base-200 p-2 flex flex-col gap-2 rounded-lg">
            {/* le title */}
            <input
              type="text"
              value={post.title}
              className="input input-ghost font-bold text-xl w-full text-center"
              onChange={(e) => {
                handleInputChange(e, "title");
              }}
            />
            <hr />
            {/* le content */}
            <textarea
              className="input input-ghost w-full p-2 h-80 break-words overflow-y-auto resize-none"
              value={post.content}
              onChange={(e) => {
                handleInputChange(e, "content");
              }}
            ></textarea>
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

export default page;
