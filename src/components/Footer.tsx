import { GraduationCap, Linkedin, Twitter, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-16 border-t border-slate-800">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
          {/* CA MONK Section */}
          <div className="max-w-md space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-600 rounded-lg">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight">CA MONK</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Empowering the next generation of financial leaders with tools, community, and knowledge.
              Building an industry-ready workforce for the global finance sector.
            </p>
          </div>

          {/* CONNECT Section */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold tracking-wider text-slate-500 uppercase">Connect With Us</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-2 bg-slate-800 rounded-full hover:bg-blue-600 transition-all duration-300 group"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5 text-slate-400 group-hover:text-white" />
              </a>
              <a
                href="#"
                className="p-2 bg-slate-800 rounded-full hover:bg-sky-500 transition-all duration-300 group"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5 text-slate-400 group-hover:text-white" />
              </a>
              <a
                href="#"
                className="p-2 bg-slate-800 rounded-full hover:bg-pink-600 transition-all duration-300 group"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5 text-slate-400 group-hover:text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} CA Monk. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-slate-500 hover:text-white transition-colors duration-200 text-sm">
              Privacy Policy
            </a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors duration-200 text-sm">
              Terms of Service
            </a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors duration-200 text-sm">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

