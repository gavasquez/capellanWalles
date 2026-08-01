"use server";

import prisma from "@/lib/prisma";

export const getDonations = async (siteId: string) => {
  try {
    const donations = await prisma.donationAccount.findMany({
      where: { siteId },
      orderBy: { createdAt: 'desc' },
    });
    return donations;
  } catch (error) {
    return [];
  }
};
