"use server";

import { revalidatePath } from "next/cache";

import prisma from "@/lib/prisma";

interface CreateTestimonyInput {
  quote: string;
  author?: string;
  siteId: string;
}

export const createTestimony = async (data: CreateTestimonyInput) => {
  try {
    await prisma.testimony.create({
      data: {
        quote: data.quote,
        author: data.author,
        approved: true,
        siteId: data.siteId,
      },
    });

    revalidatePath("/");
    revalidatePath("/admin/testimonies");

    return { success: true, message: 'Testimonio creado y aprobado' };
  } catch (error) {
    console.error('Error creating testimony:', error);
    return { success: false, message: 'Error al crear testimonio' };
  }
};

export const approveTestimony = async (id: string) => {
  try {
    await prisma.testimony.update({
      where: { id },
      data: { approved: true },
    });

    revalidatePath("/");
    revalidatePath("/admin/testimonies");

    return { success: true };
  } catch (error) {
    console.error('Error approving testimony:', error);
    throw error;
  }
};

export const deleteTestimony = async (id: string) => {
  try {
    await prisma.testimony.delete({
      where: { id },
    });

    revalidatePath("/");
    revalidatePath("/admin/testimonies");

    return { success: true };
  } catch (error) {
    console.error('Error deleting testimony:', error);
    throw error;
  }
};
