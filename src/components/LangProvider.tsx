"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { getDict, LANG_COOKIE, normalizeLang, type Dict, type Lang } from "@/lib/i18n";

const LangContext = createContext<Lang>("es");

function writeCookie(lang: Lang) {
  document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
}

/**
 * Recibe el idioma que leyó el servidor. Si la URL trae ?lang=en|es,
 * lo guarda en la cookie y recarga los datos del servidor en ese idioma.
 */
export function LangProvider({
  lang,
  children,
}: {
  lang: Lang;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const fromUrl = searchParams.get("lang");
    if (fromUrl && normalizeLang(fromUrl) !== lang) {
      writeCookie(normalizeLang(fromUrl));
      router.refresh();
    }
  }, [searchParams, lang, router]);

  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export function useLang(): { lang: Lang; t: Dict } {
  const lang = useContext(LangContext);
  return { lang, t: getDict(lang) };
}

export function LangToggle({ className = "" }: { className?: string }) {
  const { lang } = useLang();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function choose(next: Lang) {
    if (next === lang) return;
    writeCookie(next);
    // Saca ?lang de la URL para que no pise la elección
    const params = new URLSearchParams(searchParams.toString());
    params.delete("lang");
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname);
    router.refresh();
  }

  return (
    <div
      role="group"
      aria-label="Idioma / Language"
      className={`inline-flex overflow-hidden rounded-full border text-xs font-semibold ${className}`}
      style={{ borderColor: "color-mix(in srgb, var(--theme-text, #fff) 25%, transparent)" }}
    >
      {(["es", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => choose(code)}
          aria-pressed={lang === code}
          className="px-3 py-1.5 uppercase transition-opacity"
          style={
            lang === code
              ? { backgroundColor: "var(--theme-text, #fff)", color: "var(--theme-background, #000)" }
              : { color: "var(--theme-text, #fff)", opacity: 0.7 }
          }
        >
          {code}
        </button>
      ))}
    </div>
  );
}

/** Para páginas fuera del flujo de reservas (login, registro): lee la cookie en el navegador. */
function readCookieLang(): Lang {
  const match = document.cookie.match(new RegExp(`(?:^|; )${LANG_COOKIE}=([^;]*)`));
  return normalizeLang(match?.[1]);
}

const noopSubscribe = () => () => {};

export function useCookieLang(): { lang: Lang; t: Dict } {
  const lang = useSyncExternalStore(noopSubscribe, readCookieLang, () => "es" as Lang);
  return { lang, t: getDict(lang) };
}
