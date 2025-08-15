"use client";
import { saveUser } from "@/utils/dbController";
import { UserButton, useUser } from "@clerk/nextjs";
import { NotebookPen } from "lucide-react";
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
            <NotebookPen className="md:w-6 w-4" />
          </div>
        </div>
        <div className="md:flex hidden gap-2">{renderLinks("btn")}</div>
        <div className="flex gap-2 justify-between items-center">
          <p>{user?.fullName}</p>
          <UserButton />
        </div>
      </div>
      <div>
        <hr />
      </div>
    </div>
  );
};

export default Navbar;
