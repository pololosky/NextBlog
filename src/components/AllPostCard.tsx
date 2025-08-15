import { Post } from "@/generated/prisma";
import { getUserNameById } from "@/utils/dbController";
import React, { HtmlHTMLAttributes, useEffect, useState } from "react";

type InvoiceCardProps = {
  post: Post;
};

const AllPostCard: React.FC<InvoiceCardProps> = ({ post }) => {
  // --------------------- pour le nom du user ----------------------------------------------------------------------
  const [userName, setUserName] = useState("");
  //  la fonction
  const handleUserName = async () => {
    const name = await getUserNameById(post.authorId);
    if (name) {
      return name;
    } else {
      return "unknow";
    }
  };
  //   le useEffect
  useEffect(() => {
    const fetchUserName = async () => {
      const data = await handleUserName();
      setUserName(data);
    };
    fetchUserName();
  }, []);

  //   ---------la gestion des infos du dialog-------------------

  return (
    <div>
      {/* You can open the modal using document.getElementById('ID').showModal() method */}
      <div
        className="flex flex-col border gap-3 border-accent p-3 cursor-pointer rounded-xl"
        onClick={() => {
          const modal = document.getElementById(
            "my_modal_4"
          ) as HTMLDialogElement | null;
          if (modal) {
            modal.showModal();
          }
        }}
      >
        <div className="flex justify-between items-center">
          <p className="badge badge-neutral">published by {userName} </p>
          <p className="badge badge-ghost">
            on {post.createdAt.toLocaleDateString()}
          </p>
        </div>
        <div className="flex justify-center">
          <p className="text-3xl font-bold">{post.title}</p>
        </div>
      </div>
      {/* dialogue */}
      <dialog id="my_modal_4" className="modal">
        <div className="modal-box w-11/12 max-w-5xl">
          <h3 className="font-bold flex justify-center text-xl">
            {post.title}
          </h3>
          <div className="bg-base-200 rounded-xl p-2">
            <p className="py-4">{post.content}</p>
          </div>
          <div className="modal-action">
            <form method="dialog">
              {/* if there is a button, it will close the modal */}
              <button className="btn btn-accent rounded-lg">Close</button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default AllPostCard;
