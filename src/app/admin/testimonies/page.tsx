import { getTestimonies } from '@/actions/auth/testimony/get-testimonies';
import { FormTestimony } from '@/components/ui/admin/testimony/FormTestimony';
import { Wrapper } from '@/components';
import siteId from '@/utils/getSiteId';
import prisma from '@/lib/prisma';

export default async function TestimoniesPage() {
  const testimonies = await getTestimonies(siteId);
  
  // Obtener también los no aprobados para el admin
  const allTestimonies = await prisma.testimony.findMany({
    where: { siteId },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <Wrapper>
      <div className="container-fluid relative px-3">
        <div className="layout-specing">
          <div className="flex justify-between items-center">
            <FormTestimony testimonies={allTestimonies} siteId={siteId} />
          </div>
        </div>
      </div>
    </Wrapper>
  );
}
