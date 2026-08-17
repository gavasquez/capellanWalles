"use server";

import { revalidatePath } from "next/cache";

import prisma from "@/lib/prisma";

interface UpdateWelcomeInput {
  id?: string;
  title: string;
  description: string;
  siteId: string;
}

export const updateWelcome = async (data: UpdateWelcomeInput) => {
  try {
    if (data.id) {
      // Actualizar existente
      await prisma.welcomeSection.update({
        where: { id: data.id },
        data: {
          title: data.title,
          description: data.description,
        },
      });
    } else {
      // Crear nuevo
      await prisma.welcomeSection.create({
        data: {
          title: data.title,
          description: data.description,
          siteId: data.siteId,
        },
      });
    }

    revalidatePath("/");
    revalidatePath("/admin/welcome");

    return { success: true, message: 'Sección de bienvenida actualizada' };
  } catch (error) {
    console.error('Error updating welcome section:', error);
    return { success: false, message: 'Error al actualizar la sección' };
  }
};
