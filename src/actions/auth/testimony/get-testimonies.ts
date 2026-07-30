"use server";

import prisma from "@/lib/prisma";

export const getTestimonies = async (siteId: string) => {
  try {
    const testimonies = await prisma.testimony.findMany({
      where: {
        siteId: siteId,
        approved: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
    return testimonies;
  } catch (error) {
    console.error("Error fetching testimonies:", error);
    return [];
  }
};
