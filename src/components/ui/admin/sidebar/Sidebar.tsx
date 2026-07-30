import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AiFillLike } from 'react-icons/ai';
import { BiSolidBookAlt } from 'react-icons/bi';
import { FaHeart, FaComments, FaBook, FaEnvelope } from 'react-icons/fa';
import { IoHomeOutline, IoImageSharp, IoInformationCircleOutline, IoSettingsOutline } from 'react-icons/io5';
import SimpleBarReact from "simplebar-react";



export const Sidebar = () => {
  const [ manu, setManu ] = useState( '' );
  const [ subManu, setSubManu ] = useState( '' );
  const pathname = usePathname();

  useEffect( () => {
    setManu( pathname );
    setSubManu( pathname );
    window.scrollTo( 0, 0 );
  }, [ setManu, setSubManu ] );

  return (
    <nav className="sidebar-wrapper sidebar-dark">

      <div className=" sidebar-content">

        <div className="sidebar-brand">
          <button onClick={ () => window.location.href = '/' } className="sidebar-brand-icon">
            <Image src={ `/uploads/favicon.ico` } width={ 50 } height="24" alt="Logo de la web" />
          </button>
        </div>

        <SimpleBarReact style={ { height: "calc(100% - 70px)" } }>
          <ul className="sidebar-menu border-t border-white/10">
            <li>
              <Link href="/admin" onClick={ ( e ) => { setSubManu( subManu === "/admin" ? "" : "/admin" ); } }><IoHomeOutline className=" me-3 icon " />Inicio</Link>
            </li>
            <li>
              <Link href="/admin/settings" onClick={ ( e ) => { setSubManu( subManu === "/admin/settings" ? "" : "/admin/settings" ); } }><IoSettingsOutline className="me-3 icon" />Configuración</Link>
            </li>
            <li>
              <Link href="/admin/redes-sociales" onClick={ ( e ) => { setSubManu( subManu === "/admin/redes-sociales" ? "" : "/admin/redes-sociales" ); } }><AiFillLike className="me-3 icon" />Redes Sociales</Link>
            </li>
            <li>
              <Link href="/admin/hero" onClick={ ( e ) => { setSubManu( subManu === "/admin/hero" ? "" : "/admin/hero" ); } }><IoImageSharp className="me-3 icon" />Hero / Banner</Link>
            </li>
            <li>
              <Link href="/admin/about" onClick={ ( e ) => { setSubManu( subManu === "/admin/about" ? "" : "/admin/about" ); } }><IoInformationCircleOutline className="me-3 icon" />Sobre Nosotros</Link>
            </li>
            <li>
              <Link href="/admin/footer" onClick={ ( e ) => { setSubManu( subManu === "/admin/footer" ? "" : "/admin/footer" ); } }><BiSolidBookAlt className="me-3 icon" />Pie de página</Link>
            </li>
            <li className="border-t border-white/10 mt-4 pt-4">
              <span className="text-xs font-semibold uppercase text-white/50 px-4 block mb-3">Secciones Espirituales</span>
            </li>
            <li>
              <Link href="/admin/welcome" onClick={ ( e ) => { setSubManu( subManu === "/admin/welcome" ? "" : "/admin/welcome" ); } }><IoInformationCircleOutline className="me-3 icon" />Bienvenida</Link>
            </li>
            <li>
              <Link href="/admin/gratitude" onClick={ ( e ) => { setSubManu( subManu === "/admin/gratitude" ? "" : "/admin/gratitude" ); } }><FaHeart className="me-3 icon" />Gratitud</Link>
            </li>
            <li>
              <Link href="/admin/testimonies" onClick={ ( e ) => { setSubManu( subManu === "/admin/testimonies" ? "" : "/admin/testimonies" ); } }><FaComments className="me-3 icon" />Testimonios</Link>
            </li>
            <li>
              <Link href="/admin/resources" onClick={ ( e ) => { setSubManu( subManu === "/admin/resources" ? "" : "/admin/resources" ); } }><FaBook className="me-3 icon" />Recursos</Link>
            </li>
            <li>
              <Link href="/admin/newsletter" onClick={ ( e ) => { setSubManu( subManu === "/admin/newsletter" ? "" : "/admin/newsletter" ); } }><FaEnvelope className="me-3 icon" />Newsletter</Link>
            </li>
          </ul>
        </SimpleBarReact>
      </div>
    </nav >
  );
};
