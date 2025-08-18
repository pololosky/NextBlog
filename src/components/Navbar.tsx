"use client";
import { saveUser } from "@/utils/dbController";
import { UserButton, useUser } from "@clerk/nextjs";
import { AlignJustify, NotebookPen } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect } from "react";

const Navbar = () => {
  const pathname = usePathname();
  // importer le user
  const { user } = useUser();
  //
  useEffect(() => {
    if (user?.primaryEmailAddress?.emailAddress && user.fullName) {
      // saveUser(user.primaryEmailAddress.emailAddress, user.fullName);
      saveUser(user.primaryEmailAddress.emailAddress, user.fullName);
    }
  }, [user]);

  // pour les liens
  const links = [
    {
      href: "/",
      label: "Home",
    },
    {
      href: "/blogs",
      label: "My Blogs",
    },
  ];
  // pour voir si un liens est actif
  const isActiveLink = (href: string) => {
    return pathname.replace(/\/$/, "") === href.replace(/\/$/, "");
  };
  //   pour afficher les liens
  const renderLinks = (className: string) => {
    return links.map(({ href, label }) => (
      <Link
        href={href}
        key={label}
        className={`btn btn-sm rounded-lg ${className} ${
          isActiveLink(href) ? "btn-accent" : ""
        }`}
      >
        {label}
      </Link>
    ));
  };

  return (
    <div className="flex flex-col p-4 gap-2">
      <div className="flex justify-between items-center">
        <div className="flex gap-2 justify-center items-center">
          <h1 className="md:text-3xl text-xl italic">
            Next<span className="text-accent">Blog</span>
          </h1>
          <div className="bg-accent md:p-2 p-1 rounded-full">
            <NotebookPen className="md:w-6 w-6" />
          </div>
        </div>
        <div className="md:flex hidden gap-2">{renderLinks("btn")}</div>
        <div className="flex gap-2 justify-between items-center">
          <p className="md:flex hidden">{user?.fullName}</p>
          <UserButton />
          <button
            className="md:hidden flex btn btn-ghost p-2 rounded-lg"
            onClick={() => {
              const modal = document.getElementById(
                "my_modal_2"
              ) as HTMLDialogElement | null;
              if (modal) {
                modal.showModal();
              }
            }}
          >
            <AlignJustify />
          </button>
        </div>
      </div>
      <div>
        <hr />
      </div>
      <dialog id="my_modal_2" className="modal">
        <div className="modal-box flex justify-center gap-2 items-center">
          <Link href={"/"} className="btn btn-neutral p-2 rounded-lg w-1/2"> <p className="text-lg font-bold">Home</p> </Link>
          <Link href={"/blogs"} className="btn btn-neutral p-2 rounded-lg w-1/2"> <p className="text-lg font-bold">MyBlogs</p> </Link>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </div>
  );
};

export default Navbar;
