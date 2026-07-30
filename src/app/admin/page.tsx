import { Wrapper } from "@/components";
import Link from "next/link";

export default async function Page() {  

  const sections = [
    { title: "Configuración", href: "/admin/settings", icon: "⚙️" },
    { title: "Redes Sociales", href: "/admin/redes-sociales", icon: "👥" },
    { title: "Hero / Banner", href: "/admin/hero", icon: "🖼️" },
    { title: "Sobre Nosotros", href: "/admin/about", icon: "ℹ️" },
    { title: "Pie de página", href: "/admin/footer", icon: "📄" },
    { title: "Bienvenida", href: "/admin/welcome", icon: "👋" },
    { title: "Gratitud", href: "/admin/gratitude", icon: "❤️" },
    { title: "Testimonios", href: "/admin/testimonies", icon: "💬" },
    { title: "Recursos", href: "/admin/resources", icon: "📚" },
    { title: "Newsletter", href: "/admin/newsletter", icon: "📧" },
  ];

  return (
    <Wrapper>
      <div className="container-fluid relative px-3">
        <div className="layout-specing">
          <div className="w-full">
            <h1 className="text-3xl font-bold mb-8">Panel de Administración</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sections.map((section) => (
                <Link
                  key={section.href}
                  href={section.href}
                  className="block p-6 bg-white border border-gray-200 rounded-lg hover:shadow-lg hover:border-blue-500 transition-all duration-300"
                >
                  <div className="text-4xl mb-3">{section.icon}</div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {section.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Wrapper>
  );
}
