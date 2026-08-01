import { truncateDescription } from '@/utils/truncateDescripcion';
import Image from 'next/image';
import Link from 'next/link';
import { CiFacebook, CiInstagram, CiLinkedin, CiTwitter, CiYoutube } from 'react-icons/ci';
import { FaTiktok, FaXTwitter } from 'react-icons/fa6';
import ContenidoDynamico from '../admin/contenido/DynamicContent';

interface Props {
  id: string | undefined | null;
  siteName: string | undefined | null;
  logoUrl: string | undefined | null;
  description: string | undefined | null;
  facebookUrl: string | undefined | null;
  twitterUrl: string | undefined | null;
  instagramUrl: string | undefined | null;
  linkedinUrl: string | undefined | null;
  youtubeUrl: string | undefined | null;
  tiktokUrl: string | undefined | null;
  siteColor: string | undefined | null;
  siteColorText: string | undefined | null;
  policyPrivacyText: string | undefined | null;
  footer: {
    id: string;
    address: string;
    phoneNumber: string;
    createdAt: Date;
    updatedAt: Date;
  } | null;
  donations?: Array<{
    id: string;
    bankName: string;
    accountNumber: string;
    accountHolder?: string | null;
    currency?: string | null;
  }> | null;
}

export default function Footer( { id, siteName, logoUrl, footer, donations, description, facebookUrl, twitterUrl, instagramUrl, linkedinUrl, youtubeUrl, tiktokUrl, siteColor, siteColorText, policyPrivacyText }: Props ) {

  const { address = '', phoneNumber = '' } = footer || {};
  const colorText = siteColorText || '#FFFFFF';
  const descripcionSite = description ? description : 'Descripción de la web';

  return (
    <div>
      <footer className="footer relative text-gray-200 shadow-footer-strong bg-slate-900" style={ { backgroundColor: siteColor || '#000' } }>
        <div className="container relative">
          <div className="grid grid-cols-12">
            <div className="col-span-12">
              <div className="py-[30px] px-0">
                <div className="grid md:grid-cols-12 grid-cols-1 gap-[30px]">
                  <div className="lg:col-span-4 md:col-span-12">

                    <div className="flex items-center justify-start space-x-2">
                      <Link href="/#" className="text-[22px] focus:outline-none">
                        <Image src={ logoUrl ? logoUrl : '/uploads/favicon.ico' } width={ 70 } height={ 70 } alt={ description ? description : 'Logo de la web' } />
                      </Link>
                      <h1 className="text-center mt-2" style={ { color: colorText } }>{ siteName ? siteName : 'Nombre del sitio' }</h1>
                    </div>
                    <ContenidoDynamico text={ descripcionSite! } colorText={ colorText } />
                  </div>

                  <div className="lg:col-span-4 md:col-span-12 grid items-center">
                    <div className="text-center">
                      <h6 className="tracking-[0px] font-semibold" style={ { color: colorText } }>
                        Dirección: { address ? address : 'No se ha cargado ninguna dirección' }
                      </h6>
                      <h6 className="tracking-[0px] font-semibold mt-5" style={ { color: colorText } }>
                        Teléfono: { phoneNumber ? phoneNumber : 'No se ha cargado ningun número de teléfono' }
                      </h6>
                    </div>
                  </div>
                  {/* Donaciones */}
                  <div className="lg:col-span-4 md:col-span-12 grid items-start">
                    <div className="text-left">
                      <h6 className="tracking-[0px] font-semibold flex items-center gap-2" style={ { color: colorText } }>
                        <span aria-hidden>🤝</span>
                        Donaciones
                      </h6>
                      <p className="mt-2 text-sm opacity-90" style={ { color: colorText } }>
                        Apoya nuestra misión con tu aporte. ¡Gracias por tu generosidad!
                      </p>
                      {
                        donations && donations.length > 0 ? (
                          <ul className="mt-4 space-y-3">
                            { donations.map( (d) => (
                              <li key={ d.id } className="text-sm">
                                <div className="rounded-md px-3 py-2 bg-white/10 backdrop-blur-[1px] border border-white/10">
                                  <div className="flex items-center justify-between flex-wrap gap-x-2 gap-y-1" style={ { color: colorText } }>
                                    <span className="font-semibold">{ d.bankName }</span>
                                    <span className="font-mono text-[13px] opacity-90">{ d.accountNumber }</span>
                                  </div>
                                  <div className="mt-1 flex items-center gap-3 text-[13px] opacity-90" style={ { color: colorText } }>
                                    { d.accountHolder && <span>{ d.accountHolder }</span> }
                                    { d.currency && <span className="px-1.5 py-0.5 rounded border border-white/20 text-[12px]">{ d.currency }</span> }
                                  </div>
                                </div>
                              </li>
                            ) ) }
                          </ul>
                        ) : (
                          <p className="mt-4 text-sm opacity-75" style={ { color: colorText } }>
                            Próximamente compartiremos nuestras cuentas para donaciones.
                          </p>
                        )
                      }
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-row justify-center items-center py-[10px] gap-4">
            {/* Facebook */ }
            { facebookUrl && (
              <Link
                href={ facebookUrl }
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Síguenos en Facebook"
                title="Visitar nuestra página de Facebook"
                className="focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                tabIndex={ 0 }
              >
                <CiFacebook
                  size={ 30 }
                  className="hover:text-white transition-colors duration-200"
                  style={ { color: colorText } }
                  aria-hidden="true"
                  role="img"
                />
                <span className="sr-only">Síguenos en Facebook</span>
              </Link>
            ) }

            {/* Twitter */ }
            { twitterUrl && (
              <Link
                href={ twitterUrl }
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Síguenos en X (Twitter)"
                title="Visitar nuestro perfil de X (Twitter)"
                className="focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                tabIndex={ 0 }
              >
                <FaXTwitter
                  size={ 26 }
                  className="hover:text-white transition-colors duration-200"
                  style={ { color: colorText } }
                  aria-hidden="true"
                  role="img"
                />
                <span className="sr-only">Síguenos en X (Twitter)</span>
              </Link>
            ) }

            {/* Instagram */ }
            { instagramUrl && (
              <Link
                href={ instagramUrl }
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Síguenos en Instagram"
                title="Visitar nuestro perfil de Instagram"
                className="focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                tabIndex={ 0 }
              >
                <CiInstagram
                  size={ 30 }
                  className="hover:text-white transition-colors duration-200"
                  style={ { color: colorText } }
                  aria-hidden="true"
                  role="img"
                />
                <span className="sr-only">Síguenos en Instagram</span>
              </Link>
            ) }

            {/* LinkedIn */ }
            { linkedinUrl && (
              <Link
                href={ linkedinUrl }
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Síguenos en LinkedIn"
                title="Visitar nuestro perfil de LinkedIn"
                className="focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                tabIndex={ 0 }
              >
                <CiLinkedin
                  size={ 30 }
                  className="hover:text-white transition-colors duration-200"
                  style={ { color: colorText } }
                  aria-hidden="true"
                  role="img"
                />
                <span className="sr-only">Síguenos en LinkedIn</span>
              </Link>
            ) }

            {/* YouTube */ }
            { youtubeUrl && (
              <Link
                href={ youtubeUrl }
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Síguenos en YouTube"
                title="Visitar nuestro canal de YouTube"
                className="focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                tabIndex={ 0 }
              >
                <CiYoutube
                  size={ 30 }
                  className="hover:text-white transition-colors duration-200"
                  style={ { color: colorText } }
                  aria-hidden="true"
                  role="img"
                />
                <span className="sr-only">Síguenos en YouTube</span>
              </Link>
            ) }

            {/* TikTok */ }
            { tiktokUrl && (
              <Link
                href={ tiktokUrl }
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Síguenos en TikTok"
                title="Visitar nuestro perfil de TikTok"
                className="focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                tabIndex={ 0 }
              >
                <FaTiktok
                  size={ 26 }
                  className="hover:text-white transition-colors duration-200"
                  style={ { color: colorText } }
                  aria-hidden="true"
                  role="img"
                />
                <span className="sr-only">Síguenos en TikTok</span>
              </Link>
            ) }
          </div>
          <div className="flex items-center  justify-center py-[10px] gap-4">
            {
              policyPrivacyText && ( <Link href={ `/policy-privacy/${ id }` } className="text-[16px] focus:outline-none" style={ { color: colorText } } target="_blank">
                Política de privacidad
              </Link> )
            }
          </div>
        </div>
        <div className="py-[30px] px-0 border-t" style={ { borderColor: colorText } }>
          <div className="container relative text-center">
            <div className="grid items-center">
              <Link href="#" className="text-center" target="_blank">
                <p className="mb-0" style={ { color: colorText } }>© { new Date().getFullYear() } <i className="mdi mdi-heart text-red-600"></i></p>
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
