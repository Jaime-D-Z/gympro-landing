// 1. IMPORTANTE: Tienes que importar el archivo globals.css
import "./globals.css";    

export const metadata = {
  title: "Gym Pro Lima",
  description: "Entrena con nosotros y transforma tu cuerpo",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      {/* Las clases de Tailwind ahora sí funcionarán */}
      <body className="bg-gray-50 text-gray-800">
        {children}
      </body>
    </html>
  );
}