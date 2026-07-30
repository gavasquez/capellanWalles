import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import siteId from '@/utils/getSiteId';

export async function POST(request: NextRequest) {
  try {
    const { email, name } = await request.json();

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Email inválido' },
        { status: 400 }
      );
    }

    // Verificar si ya existe
    const existing = await prisma.newsletterSubscriber.findUnique({
      where: { email },
    });

    if (existing) {
      return NextResponse.json(
        { error: 'Este email ya está suscrito' },
        { status: 400 }
      );
    }

    // Crear suscriptor
    await prisma.newsletterSubscriber.create({
      data: {
        email,
        name,
        siteId: siteId,
      },
    });

    return NextResponse.json(
      { message: 'Suscripción exitosa' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error subscribing to newsletter:', error);
    return NextResponse.json(
      { error: 'Error al procesar la suscripción' },
      { status: 500 }
    );
  }
}
