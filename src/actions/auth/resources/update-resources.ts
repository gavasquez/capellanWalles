"use server";

import prisma from "@/lib/prisma";

interface CreateResourceInput {
  title: string;
  content: string;
  category?: string;
  imageUrl?: string;
  siteId: string;
}

export const createResource = async (data: CreateResourceInput) => {
  try {
    await prisma.resource.create({
      data: {
        title: data.title,
        content: data.content,
        category: data.category,
        imageUrl: data.imageUrl,
        siteId: data.siteId,
      },
    });

    return { success: true, message: 'Recurso creado' };
  } catch (error) {
    console.error('Error creating resource:', error);
    return { success: false, message: 'Error al crear recurso' };
  }
};

export const deleteResource = async (id: string) => {
  try {
    await prisma.resource.delete({
      where: { id },
    });

    return { success: true };
  } catch (error) {
    console.error('Error deleting resource:', error);
    throw error;
  }
};

export const toggleFeatured = async (id: string) => {
  try {
    const resource = await prisma.resource.findUnique({
      where: { id },
      select: { featured: true },
    });

    await prisma.resource.update({
      where: { id },
      data: { featured: !resource?.featured },
    });

    return { success: true };
  } catch (error) {
    console.error('Error toggling featured:', error);
    throw error;
  }
};
