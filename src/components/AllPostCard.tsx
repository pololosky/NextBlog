import { Post } from "@/generated/prisma";
import { getUserNameById } from "@/utils/dbController";
import React, { useEffect, useState } from "react";

type AllPostCardProps = {
  post: Post;
};

const AllPostCard: React.FC<AllPostCardProps> = ({ post }) => {
  const [userName, setUserName] = useState("");

  // Récupère le nom de l'utilisateur
  useEffect(() => {
    const fetchUserName = async () => {
      const name = await getUserNameById(post.authorId);
      setUserName(name || "unknown");
    };
    fetchUserName();
  }, [post.authorId]);

  // ---------------- Action sur le dialog---------------------------------------------------
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const openModal = (post: Post) => {
    setSelectedPost(post);
    (
      document.getElementById(`modal_${post.id}`) as HTMLDialogElement
    )?.showModal();
  };
  const closeModal = () => {
    (document.getElementById(`modal_${post.id}`) as HTMLDialogElement)?.close();
  };

  return (
    <div className="border border-accent md:p-3 p-1 bg-base-200 cursor-pointer rounded-lg flex flex-col justify-center items-center gap-2">
      <div
        className="flex flex-col gap-3 w-full"
        onClick={() => openModal(post)}
      >
        <div className="flex justify-between items-center p-2">
          <p className="badge badge-neutral flex">
            {" "}
            <span className="md:flex hidden">published</span> by {userName}
          </p>
          <p className="badge badge-ghost">
            on {post.createdAt.toLocaleDateString()}
          </p>
        </div>
        <div className="flex justify-center">
          <p className="text-2xl font-bold text-center">{post.title}</p>
        </div>
      </div>
      {/* Modal avec un ID unique par post */}
      <dialog id={`modal_${post.id}`} className="modal">
        <div className="modal-box w-11/12 max-w-5xl">
          <h3 className="font-bold flex justify-center text-xl">
            {selectedPost?.title}
          </h3>
          <div className="bg-base-200 rounded-xl p-2">
            <p className="py-4  break-words overflow-y-auto max-h-52">
              {selectedPost?.content}
            </p>
          </div>
          <div className="modal-action">
            <form method="dialog">
              <button
                onClick={closeModal}
                className="btn btn-accent rounded-lg"
              >
                Close
              </button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default AllPostCard;
