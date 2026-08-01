//export const revalidate = 30;
import { getDataPage } from '@/actions/information/get-information';
import { About, Footer, TopMenu, WhatsAppButton, Welcome, GratitudeSection, TestimonySection, CommunitySection, ResourcesSection, NewsletterSection } from '@/components';
import ContenidoDynamico from '@/components/ui/admin/contenido/DynamicContent';
import Image from 'next/image';
import siteId from '@/utils/getSiteId';

export default async function Page() {

  const { siteSettings, hero, welcome, aboutUs, gratitude, testimonies, serviceSettings, services, resources, parallax, newsletter, footer, donations } = await getDataPage();

  return (
    <>
      <TopMenu
        logoUrl={ siteSettings?.siteLogoUrl }
        siteName={ siteSettings?.siteName }
        facebookUrl={ siteSettings?.facebookUrl }
        twitterUrl={ siteSettings?.twitterUrl }
        instagramUrl={ siteSettings?.instagramUrl }
        linkedinUrl={ siteSettings?.linkedinUrl }
        youtubeUrl={ siteSettings?.youtubeUrl }
        tiktokUrl={ siteSettings?.tiktokUrl }
        siteColor={ siteSettings?.siteColor }
        siteColorText={ siteSettings?.siteColorText }
      />

      <section className="py-36 md:py-30 w-full table relative bg-center bg-no-repeat bg-cover" style={ { backgroundImage: hero?.imageUrl ? `url(${ hero?.imageUrl })` : 'url("/uploads/bg-video.png")' } }>
        <div className="absolute inset-0 bg-black/80"></div>
        <div className="container relative">
          <div className="grid grid-cols-1 text-center">
            <Image src={ siteSettings?.siteLogoUrl ? siteSettings?.siteLogoUrl : '/uploads/favicon.ico' } width={ 250 } height={ 150 } className="mx-auto mt-8 sm:w-72 sm:h-72 md:w-96 md:h-96" alt={ siteSettings?.siteName ?? 'Logo del Sitio' } />
            <h4 className="text-white lg:text-5xl text-4xl lg:leading-normal leading-normal font-medium my-6 position-relative">{ hero?.title ? hero?.title : 'Titulo del Hero / Banner' }</h4>

            <div className="opacity-50 mb-0 max-w-xl text-lg mx-auto">
              <ContenidoDynamico text={ hero?.content ? hero?.content : 'Contenido del Hero / Banner' } colorText={ "#FFFFFF" } />
            </div>
          </div>
        </div>
      </section>

      {/* Sección de Bienvenida */ }
      <Welcome 
        welcome={ welcome } 
        textColor={ siteSettings?.siteColorText ? siteSettings?.siteColorText : '#000' } 
      />

      {/* Sección Sobre Nosotros */ }
      {
        aboutUs && <About
          about={ aboutUs }
          textColor={ siteSettings?.siteColorText ? siteSettings?.siteColorText : '#000' }
        />
      }

      {/* Sección de Gratitud */ }
      {
        gratitude && <GratitudeSection
          gratitude={ gratitude }
          textColor={ siteSettings?.siteColorText ? siteSettings?.siteColorText : '#000' }
          siteColor={ siteSettings?.siteColor }
        />
      }

      {/* Sección de Testimonios */ }
      {
        testimonies && testimonies.length > 0 && <TestimonySection
          testimonies={ testimonies }
          textColor={ siteSettings?.siteColorText ? siteSettings?.siteColorText : '#000' }
          siteColor={ siteSettings?.siteColor }
        />
      }

      {/* Sección de Comunidad */ }
      <CommunitySection
        textColor={ siteSettings?.siteColorText ? siteSettings?.siteColorText : '#000' }
        siteColor={ siteSettings?.siteColor }
        siteId={ siteId }
      />

      {/* Sección de Recursos */ }
      {
        resources && resources.length > 0 && <ResourcesSection
          resources={ resources }
          textColor={ siteSettings?.siteColorText ? siteSettings?.siteColorText : '#000' }
          siteColor={ siteSettings?.siteColor }
        />
      }

      {/* Sección de Newsletter */ }
      {
        newsletter && <NewsletterSection
          newsletter={ newsletter }
          textColor={ siteSettings?.siteColorText ? siteSettings?.siteColorText : '#000' }
          siteColor={ siteSettings?.siteColor }
        />
      }
      {/* Footer */ }

      <WhatsAppButton phoneNumber={ footer?.phoneNumber } message="¡Hola! Quiero más información." />

      <Footer
        id={ siteSettings?.id }
        siteName={ siteSettings?.siteName }
        footer={ footer }
        logoUrl={ siteSettings?.siteLogoUrl }
        description={ siteSettings?.description }
        facebookUrl={ siteSettings?.facebookUrl }
        twitterUrl={ siteSettings?.twitterUrl }
        instagramUrl={ siteSettings?.instagramUrl }
        linkedinUrl={ siteSettings?.linkedinUrl }
        youtubeUrl={ siteSettings?.youtubeUrl }
        tiktokUrl={ siteSettings?.tiktokUrl }
        siteColor={ siteSettings?.siteColor }
        siteColorText={ siteSettings?.siteColorText }
        policyPrivacyText={ siteSettings?.policyPrivacyText }
        donations={ donations }
      />

    </>
  );
}
