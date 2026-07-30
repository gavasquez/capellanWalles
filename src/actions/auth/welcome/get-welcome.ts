"use server";

import prisma from "@/lib/prisma";

export const getWelcome = async (siteId: string) => {
  try {
    const welcome = await prisma.welcomeSection.findUnique({
      where: {
        siteId: siteId,
      },
    });
    return welcome;
  } catch (error) {
    console.error("Error fetching welcome section:", error);
    return null;
  }
};
