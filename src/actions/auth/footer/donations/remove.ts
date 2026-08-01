"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export const removeDonation = async (id: string) => {
  try {
    await prisma.donationAccount.delete({ where: { id } });
    revalidatePath("/");
    return { ok: true, message: "Cuenta eliminada" };
  } catch (error) {
    return { ok: false, message: "Error al eliminar" };
  }
};
