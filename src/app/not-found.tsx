import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-6">
      <div className="text-center flex flex-col gap-4">
        <p className="text-violet-400 text-sm font-semibold tracking-widest uppercase">
          404
        </p>
        <h1 className="text-4xl font-bold text-white">Página não encontrada</h1>
        <p className="text-slate-400 max-w-sm">
          A página que você está procurando não existe ou foi movida.
        </p>
        <Link
          href="/"
          className="mt-4 inline-flex items-center justify-center px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-brand-500 text-white font-medium text-sm hover:from-violet-500 hover:to-brand-400 transition-all"
        >
          Voltar ao início
        </Link>
      </div>
    </div>
  );
}
