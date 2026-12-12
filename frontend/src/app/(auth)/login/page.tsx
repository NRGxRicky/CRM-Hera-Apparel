import Link from "next/link";
import { LayoutDashboard } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background flex">
      <div className="flex-1 flex flex-col justify-center items-center p-8 relative z-10">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-[#002B49] rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-primary/20 mb-6">
              <LayoutDashboard size={32} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight">Bienvenido a RH Hera</h2>
            <p className="text-foreground/60 mt-2">Inicia sesión en tu cuenta</p>
          </div>

          <form className="space-y-6 mt-8">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5 text-foreground/90">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-card border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  placeholder="ejemplo@empresa.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-foreground/90">Contraseña</label>
                <input 
                  type="password" 
                  className="w-full bg-card border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <Link href="/" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary focus:ring-offset-background transition-all">
              Ingresar
            </Link>
          </form>
        </div>
      </div>
      
      <div className="hidden lg:block flex-1 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-[#001A2C]/40 z-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2850&ixlib=rb-4.0.3')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-0"></div>
        
        <div className="absolute inset-0 z-20 flex flex-col justify-center items-start p-24 text-white">
          <h1 className="text-5xl font-bold leading-tight mb-6 bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
            Gestión integral de<br/>tu fuerza laboral
          </h1>
          <p className="text-xl text-white/70 max-w-lg">
            Plataforma premium para RH, Nómina, Asistencia y más. Todo en un solo lugar.
          </p>
        </div>
      </div>
    </div>
  );
}
