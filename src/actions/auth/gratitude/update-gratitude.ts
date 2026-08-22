"use server";

import { revalidatePath } from "next/cache";

import prisma from "@/lib/prisma";

interface UpdateGratitudeInput {
  id?: string;
  title: string;
  description: string;
  siteId: string;
}

interface AddGratitudeItemInput {
  gratitudeId: string;
  title: string;
  description: string;
  icon?: string;
  order: number;
  siteId: string;
}

export const updateGratitude = async (data: UpdateGratitudeInput) => {
  try {
    if (data.id) {
      await prisma.gratitude.update({
        where: { id: data.id },
        data: {
          title: data.title,
          description: data.description,
        },
      });
    } else {
      await prisma.gratitude.create({
        data: {
          title: data.title,
          description: data.description,
          siteId: data.siteId,
        },
      });
    }

    revalidatePath("/");
    revalidatePath("/admin/gratitude");

    return { success: true, message: 'Sección de gratitud actualizada' };
  } catch (error) {
    console.error('Error updating gratitude:', error);
    return { success: false, message: 'Error al actualizar' };
  }
};

export const addGratitudeItem = async (data: AddGratitudeItemInput) => {
  try {
    await prisma.gratitudeItem.create({
      data: {
        title: data.title,
        description: data.description,
        icon: data.icon,
        order: data.order,
        gratitudeId: data.gratitudeId,
        siteId: data.siteId,
      },
    });

    revalidatePath("/");
    revalidatePath("/admin/gratitude");

    return { success: true, message: 'Ítem agregado' };
  } catch (error) {
    console.error('Error adding gratitude item:', error);
    return { success: false, message: 'Error al agregar ítem' };
  }
};

export const deleteGratitudeItem = async (itemId: string) => {
  try {
    await prisma.gratitudeItem.delete({
      where: { id: itemId },
    });

    revalidatePath("/");
    revalidatePath("/admin/gratitude");

    return { success: true };
  } catch (error) {
    console.error('Error deleting gratitude item:', error);
    throw error;
  }
};
