"use server";

import { revalidatePath } from "next/cache";

import prisma from "@/lib/prisma";

interface UpdateNewsletterInput {
  id?: string;
  title: string;
  description: string;
  buttonText: string;
  siteId: string;
}

export const updateNewsletter = async (data: UpdateNewsletterInput) => {
  try {
    if (data.id) {
      await prisma.newsletter.update({
        where: { id: data.id },
        data: {
          title: data.title,
          description: data.description,
          buttonText: data.buttonText,
        },
      });
    } else {
      await prisma.newsletter.create({
        data: {
          title: data.title,
          description: data.description,
          buttonText: data.buttonText,
          siteId: data.siteId,
        },
      });
    }

    revalidatePath("/");
    revalidatePath("/admin/newsletter");

    return { success: true, message: 'Newsletter actualizado' };
  } catch (error) {
    console.error('Error updating newsletter:', error);
    return { success: false, message: 'Error al actualizar' };
  }
};
