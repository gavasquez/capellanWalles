"use server";

import prisma from "@/lib/prisma";

export const getGratitude = async (siteId: string) => {
  try {
    const gratitude = await prisma.gratitude.findUnique({
      where: {
        siteId: siteId,
      },
      include: {
        items: {
          orderBy: {
            order: 'asc',
          },
        },
      },
    });
    return gratitude;
  } catch (error) {
    console.error("Error fetching gratitude section:", error);
    return null;
  }
};
