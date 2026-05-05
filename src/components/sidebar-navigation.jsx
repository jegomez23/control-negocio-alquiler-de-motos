'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  {
    href: '/motos',
    label: 'Inventario de Motos',
    note: 'Stock, estados y matriculas',
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="6.5" cy="17.5" r="2.5" />
        <circle cx="17.5" cy="17.5" r="2.5" />
        <path d="M10 17.5h5" />
        <path d="M8.5 17.5 11 12h4l2.5 5.5" />
        <path d="M9.5 12H7l-2 2.5" />
      </svg>
    ),
  },
  {
    href: '/alquileres',
    label: 'Gestion de Alquileres',
    note: 'Clientes, contratos y pagos',
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M8 7.5h8" />
        <path d="M8 11.5h8" />
        <path d="M8 15.5h4" />
        <path d="M6.5 3.5h11A1.5 1.5 0 0 1 19 5v14a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19V5a1.5 1.5 0 0 1 1.5-1.5Z" />
      </svg>
    ),
  },
];

export default function SidebarNavigation() {
  const pathname = usePathname();

  return (
    <aside className="w-full border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl md:sticky md:top-0 md:h-screen md:w-88 md:flex-none md:border-b-0 md:border-r">
      <div className="flex h-full flex-col px-4 py-5 md:px-6 md:py-8">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-300 via-amber-400 to-orange-500 text-zinc-950 shadow-[0_18px_40px_rgba(249,115,22,0.35)]">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="currentColor"
              >
                <path d="M18.2 10.4 14.9 7H9.8l-2.2 3.4H4.2L2 14.2h2.2a3.3 3.3 0 0 1 6.5 0h2.6a3.3 3.3 0 0 1 6.5 0H22l-1.8-3.8ZM7.4 9l1.2-1.8h5.5L16 9Z" />
                <path d="M7.4 18.6a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4ZM16.6 18.6a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4Z" />
              </svg>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-yellow-300">
                Motos J&M
              </p>
              <h2 className="mt-1 text-lg font-semibold text-white">
                Centro de Control
              </h2>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/8 bg-zinc-900/80 px-3 py-3">
              <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500">
                Modulos
              </p>
              <p className="mt-2 text-2xl font-semibold text-white">2</p>
            </div>
            <div className="rounded-2xl border border-yellow-400/20 bg-yellow-400/10 px-3 py-3">
              <p className="text-[10px] uppercase tracking-[0.24em] text-yellow-200/70">
                Estado
              </p>
              <p className="mt-2 text-sm font-semibold text-yellow-300">
                En linea
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <p className="px-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-zinc-500">
            Navegacion
          </p>
          <nav className="mt-3 flex flex-col gap-3">
            {links.map(({ href, label, note, icon }) => {
              const isActive = pathname === href;

              return (
                <Link
                  key={href}
                  href={href}
                  className={`group relative overflow-hidden rounded-[1.6rem] border px-4 py-4 transition-all duration-200 ${
                    isActive
                      ? 'border-yellow-400/35 bg-gradient-to-br from-yellow-400/16 via-amber-400/10 to-orange-500/12 shadow-[0_20px_45px_rgba(245,158,11,0.12)]'
                      : 'border-white/8 bg-white/[0.03] hover:border-white/15 hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-11 w-11 items-center justify-center rounded-2xl transition-colors ${
                        isActive
                          ? 'bg-yellow-300 text-zinc-950'
                          : 'bg-zinc-900 text-zinc-300 group-hover:bg-zinc-800 group-hover:text-white'
                      }`}
                    >
                      {icon}
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`text-sm font-semibold ${
                          isActive ? 'text-white' : 'text-zinc-100'
                        }`}
                      >
                        {label}
                      </p>
                      <p className="mt-1 text-xs text-zinc-400">{note}</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto hidden rounded-[1.8rem] border border-white/8 bg-gradient-to-br from-zinc-900 to-zinc-950 p-4 md:block">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-zinc-500">
            Enfoque
          </p>
          <p className="mt-3 text-sm leading-6 text-zinc-300">
            Panel limpio, rapido y centrado en ver el estado real del negocio de alquiler.
          </p>
        </div>
      </div>
    </aside>
  );
}
