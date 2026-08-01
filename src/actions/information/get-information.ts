"use server";

import prisma from "@/lib/prisma";
import siteId from "@/utils/getSiteId";

export const getDataPage = async () => {
  const [
    siteSettings,
    hero,
    welcome,
    aboutUs,
    gratitude,
    testimonies,
    serviceSettings,
    services,
    resources,
    parallax,
    newsletter,
    footer,
    donations,
  ] = await Promise.all([
    prisma.siteSettings.findUnique({
      where: {
        siteId: siteId,
      }
    }),
    prisma.hero.findUnique({
      where: {
        siteId: siteId,
      }
    }),
    prisma.welcomeSection.findUnique({
      where: {
        siteId: siteId,
      }
    }),
    prisma.aboutUs.findUnique({
      where: {
        siteId: siteId,
      }
    }),
    prisma.gratitude.findUnique({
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
    }),
    prisma.testimony.findMany({
      where: {
        siteId: siteId,
        approved: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    }),
    prisma.serviceModule.findUnique({
      where: {
        siteId: siteId,
      }
    }),
    prisma.service.findMany({
      where: {
        siteId: siteId,
      }
    }),
    prisma.resource.findMany({
      where: {
        siteId: siteId,
      },
      orderBy: [
        { featured: 'desc' },
        { createdAt: 'desc' },
      ],
    }),
    prisma.parallax.findUnique({
      where: {
        siteId: siteId,
      }
    }),
    prisma.newsletter.findUnique({
      where: {
        siteId: siteId,
      }
    }),
    prisma.footer.findUnique({
      where: {
        siteId: siteId,
      }
    }),
    prisma.donationAccount.findMany({
      where: { siteId: siteId },
      orderBy: { createdAt: 'desc' },
    }),
  ]);

  return {
    siteSettings,
    hero,
    welcome,
    aboutUs,
    gratitude,
    testimonies,
    serviceSettings,
    services,
    resources,
    parallax,
    newsletter,
    footer,
    donations,
  };
};
