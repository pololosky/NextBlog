"use server";
import { Post } from "@/generated/prisma";
import prisma from "../../lib/prisma";

// saving the user into the database
export async function saveUser(email: string, name: string) {
  if (!email) {
    return;
  }
  try {
    const existingUser = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    if (!existingUser) {
      await prisma.user.create({
        data: {
          name: name,
          email: email,
        },
      });
    }
  } catch (error) {
    throw new Error("can't save the user");
  }
}

// function pour creer un new blog
export async function createBlog(email: string, title: string) {
  if (!email) {
    return;
  }
  try {
    const user = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    if (user) {
      await prisma.post.create({
        data: {
          title: title,
          content: "",
          authorId: user.id,
        },
      });
    }
  } catch (error) {
    throw new Error("can't save the user");
  }
}

// pour recuperer toutes les posts d'un user
export async function getUserPosts(email: string) {
  if (!email) {
    return [];
  }
  try {
    const user = await prisma.user.findUnique({
      where: {
        email: email,
      },
      include: {
        posts: true,
      },
    });
    if (user) {
      return user.posts; // Retourne directement les posts
    }
    return []; // Si l'utilisateur n'existe pas, retourne un tableau vide
  } catch (error) {
    console.error("Erreur lors de la récupération des posts :", error);
    throw new Error("Impossible de récupérer les posts");
  }
}

// pour recuperer toute les notes sans exeption
export async function getAllPosts() {
  try {
    const allPosts = await prisma.post.findMany({
      where: {
        published: true,
      },
      orderBy: {
        createdAt: "desc",
      },
      include: {
        author: true,
      },
    });
    if (allPosts) {
      return allPosts;
    } else {
      return [];
    }
  } catch (error) {
    throw new Error("Impossible de récupérer les posts");
  }
}

// recuperer le nom d'un user
export async function getUserNameById(id: number) {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id: id,
      },
    });
    if (user) {
      return user.name;
    } else {
      return;
    }
  } catch (error) {
    throw new Error("can't find the user");
  }
}

// recuperer un post grace a son id
export async function getPostById(id: number) {
  try {
    const post = await prisma.post.findUnique({
      where: {
        id: id,
      },
      include: {
        author: true,
      },
    });
    if (post) {
      return post;
    } else {
      return;
    }
  } catch (error) {
    throw new Error("can't find the post");
  }
}

// fonction qui compare les users
export async function controlUser(id: number, email: string) {
  try {
    const actualUser = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    const potentialUser = await prisma.user.findUnique({
      where: {
        id: id,
      },
    });
    if (actualUser && potentialUser) {
      if (actualUser.id == potentialUser.id) {
        return true;
      } else {
        return false;
      }
    } else {
      throw new Error("l'un des deux");
    }
  } catch (error) {
    throw new Error("can't find the post");
  }
}

// fonction permettant de sauvegarder
export async function savePost(post: Post) {
  try {
    const existingPost = await prisma.post.findUnique({
      where: {
        id: post.id,
      },
    });
    if (existingPost) {
      await prisma.post.update({
        data: {
          title: post.title,
          content: post.content,
          published: post.published,
        },
        where: {
          id: post.id,
        },
      });
    }
  } catch (error) {
    throw new Error("can't save the post");
  }
}

// function pour supprimer un post
export async function deletePost(post: Post) {
  try {
    const existingPost = await prisma.post.findUnique({
      where: {
        id: post.id,
      },
    });
    if (existingPost) {
      await prisma.post.delete({
        where: {
          id: post.id,
        },
      });
    }
  } catch (error) {
    throw new Error("can't save the post");
  }
}
