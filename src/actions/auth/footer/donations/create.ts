"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export const createDonation = async (formData: FormData, siteId: string) => {
  try {
    const donation = await prisma.donationAccount.create({
      data: {
        siteId,
        bankName: formData.get("bankName")!.toString(),
        accountNumber: formData.get("accountNumber")!.toString(),
        accountHolder: formData.get("accountHolder")?.toString() || null,
        currency: formData.get("currency")?.toString() || null,
      },
    });
    revalidatePath("/");
    return { ok: true, donation, message: "Cuenta de donación creada" };
  } catch (error) {
    return { ok: false, message: "Error al crear la cuenta de donación" };
  }
};
