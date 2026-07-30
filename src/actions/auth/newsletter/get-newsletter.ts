"use server";

import prisma from "@/lib/prisma";

export const getNewsletter = async (siteId: string) => {
  try {
    const newsletter = await prisma.newsletter.findUnique({
      where: {
        siteId: siteId,
      },
    });
    return newsletter;
  } catch (error) {
    console.error("Error fetching newsletter section:", error);
    return null;
  }
};
