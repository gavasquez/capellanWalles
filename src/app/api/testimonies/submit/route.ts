import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const { quote, author, siteId } = await request.json();

    if (!quote || !quote.trim()) {
      return NextResponse.json(
        { error: 'La reflexión es requerida' },
        { status: 400 }
      );
    }

    if (!siteId) {
      return NextResponse.json(
        { error: 'SiteId es requerido' },
        { status: 400 }
      );
    }

    // Crear testimonio (no aprobado por defecto)
    const testimony = await prisma.testimony.create({
      data: {
        quote: quote.trim(),
        author: author?.trim() || null,
        approved: false, // Requiere aprobación del admin
        siteId: siteId,
      },
    });

    revalidatePath('/admin/testimonies');

    return NextResponse.json(
      { 
        message: 'Reflexión recibida correctamente',
        id: testimony.id 
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error submitting testimony:', error);
    return NextResponse.json(
      { error: 'Error al procesar tu reflexión' },
      { status: 500 }
    );
  }
}
