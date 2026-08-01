"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export const updateDonation = async (formData: FormData) => {
  try {
    const id = formData.get("id")!.toString();
    const bankName = formData.get("bankName")!.toString();
    const accountNumber = formData.get("accountNumber")!.toString();
    const accountHolder = formData.get("accountHolder")?.toString() || null;
    const currency = formData.get("currency")?.toString() || null;

    const donation = await prisma.donationAccount.update({
      where: { id },
      data: {
        bankName,
        accountNumber,
        accountHolder,
        currency,
      },
    });

    // Revalidate public homepage (footer shows donations) and admin page
    revalidatePath("/");
    revalidatePath("/admin/footer");

    return { ok: true, donation, message: "Cuenta de donación actualizada" };
  } catch (error) {
    return { ok: false, message: "Error al actualizar la cuenta de donación" };
  }
};
