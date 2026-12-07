import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";
import { Link } from "@/i18n/navigation";
import ThemeToggle from "./theme-toggle";
import LanguageSwitcher from "./language-switcher";

const whatsappHref = `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`;

export default async function Header() {
  const t = await getTranslations("nav");
  const brand = await getTranslations("brand");

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-10">

        {/* Escritorio */}
        <div className="hidden items-center py-5 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-4">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-3 justify-self-start"
          >
            <Image
              src="/lilas_cakes-logo.svg"
              alt=""
              width={512}
              height={512}
              priority
              unoptimized
              className="h-12 w-12 shrink-0 lg:h-14 lg:w-14"
            />
            <span className="min-w-0">
              <span className="block truncate whitespace-nowrap font-serif text-2xl leading-none tracking-wide text-foreground">
                {siteConfig.name}
              </span>
              <span className="mt-1.5 hidden text-[7px] uppercase tracking-[0.42em] text-primary xl:block">
                {brand("tagline")}
              </span>
            </span>
          </Link>

          <nav className="flex items-center gap-6 text-[9px] font-medium uppercase tracking-[0.34em] text-foreground/60 xl:gap-9">
            <Link href="/" className="text-foreground transition hover:text-primary">
              {t("home")}
            </Link>
            <a href="#filosofia" className="transition hover:text-primary">
              {t("philosophy")}
            </a>
            <a href="#instagram" className="transition hover:text-primary">
              {t("instagram")}
            </a>
            <a href="#contacto" className="transition hover:text-primary">
              {t("contact")}
            </a>
          </nav>

          <div className="flex items-center justify-self-end gap-3">
            <LanguageSwitcher />
            <ThemeToggle />
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden border border-primary px-5 py-2.5 text-[8px] font-medium uppercase tracking-[0.32em] text-foreground transition hover:bg-primary hover:text-background lg:inline-flex"
            >
              {t("whatsapp")}
            </a>
          </div>
        </div>

        {/* Móvil y tablet */}
        <div className="lg:hidden">
          <div className="flex items-center justify-between gap-3 py-4">
            <Link
              href="/"
              className="flex min-w-0 flex-1 items-center gap-2.5"
            >
              <Image
                src="/lilas_cakes-logo.svg"
                alt=""
                width={512}
                height={512}
                priority
                unoptimized
                className="h-9 w-9 shrink-0 sm:h-10 sm:w-10"
              />
              <span className="min-w-0">
                <span className="block truncate font-serif text-lg leading-none tracking-wide text-foreground sm:text-xl">
                  {siteConfig.name}
                </span>
                <span className="mt-1 hidden truncate text-[7px] uppercase tracking-[0.36em] text-primary sm:block">
                  {brand("tagline")}
                </span>
              </span>
            </Link>
            <div className="flex shrink-0 items-center gap-2">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
          </div>

          <nav className="no-scrollbar flex items-center gap-5 overflow-x-auto pb-3 text-[8px] font-medium uppercase tracking-[0.26em] text-foreground/60">
            <Link href="/" className="shrink-0 text-foreground">
              {t("home")}
            </Link>
            <a href="#filosofia" className="shrink-0">
              {t("philosophy")}
            </a>
            <a href="#instagram" className="shrink-0">
              {t("instagram")}
            </a>
            <a href="#contacto" className="shrink-0">
              {t("contact")}
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto hidden shrink-0 border border-primary px-3 py-1.5 text-foreground sm:inline-flex"
            >
              {t("whatsapp")}
            </a>
          </nav>
        </div>
      </div>

      {/* Doble línea dorada de separación */}
      <div aria-hidden="true">
        <div className="h-px w-full bg-line/60" />
        <div className="h-[3px] w-full bg-background" />
        <div className="h-px w-full bg-line/25" />
      </div>
    </header>
  );
}
