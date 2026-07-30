"use server";

import prisma from "@/lib/prisma";

export const getResources = async (siteId: string) => {
  try {
    const resources = await prisma.resource.findMany({
      where: {
        siteId: siteId,
      },
      orderBy: [
        { featured: 'desc' },
        { createdAt: 'desc' },
      ],
    });
    return resources;
  } catch (error) {
    console.error("Error fetching resources:", error);
    return [];
  }
};
