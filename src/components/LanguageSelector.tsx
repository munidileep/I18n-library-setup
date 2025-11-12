"use client";

import { useRouter, usePathname } from "next/navigation";
import { useLocale } from "next-intl";

export default function LanguageSelector() {
  const router = useRouter();
  const pathname = usePathname() ?? "/";
  const currentLocale = useLocale();

  const changeLocale = (locale: string) => {
    const newPath = pathname.replace(/^\/(en|hi|kn)/, `/${locale}`);
    router.push(newPath);
  };

  return (
    <div>
      {["en", "hi", "kn"].map((locale) => (
        <button
        className="bg-amber-800 p-5"
          key={locale}
          onClick={() => changeLocale(locale)}
          disabled={locale === currentLocale}
          style={{ margin: 4 }}
        >
          {locale.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
