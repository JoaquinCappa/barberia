import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Clock,
  MapPin,
  Phone,
  Scissors,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import {
  defaultBusinessTheme,
  getThemeFont,
  getThemeRadius,
} from "@/lib/business-theme";
import { ExpandableBusinessGallery } from "./ClientSections";
import { mapsLink, whatsappLink } from "@/lib/contact-links";
import { getDict } from "@/lib/i18n";
import { getLang } from "@/lib/i18n-server";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function BarberiaPage({ params }: Props) {
  const { slug } = await params;
  const lang = await getLang();
  const t = getDict(lang);

  const business = await prisma.business.findUnique({
    where: {
      slug,
    },
    select: {
      id: true,
      name: true,
      slug: true,
      description: true,
      logoUrl: true,
      coverImageUrl: true,
      address: true,
      phone: true,
      theme: true,

      photos: {
        orderBy: {
          sortOrder: "asc",
        },
        select: {
          id: true,
          url: true,
          caption: true,
        },
      },

      services: {
        where: {
          isActive: true,
        },
        orderBy: {
          name: "asc",
        },
        select: {
          id: true,
          name: true,
          description: true,
          priceInCents: true,
          durationMinutes: true,
        },
      },
    },
  });

  if (!business) {
    notFound();
  }

  const theme = {
    ...defaultBusinessTheme,
    ...(business.theme ?? {}),
  };

  const radius = getThemeRadius(theme.borderRadius);
  const font = getThemeFont(theme.fontFamily);
  const isOutlineButton = theme.buttonStyle === "outline";

  return (
    <main
      className="min-h-screen px-4 py-4 sm:px-6 sm:py-6 lg:px-8"
      style={{
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
        fontFamily: font,
      }}
    >
      <div className="mx-auto w-full max-w-5xl">
        {/* Cabecera principal */}
        <section
          className="overflow-hidden border shadow-sm"
          style={{
            borderRadius: radius,
            borderColor: theme.surfaceColor,
            backgroundColor: theme.surfaceColor,
          }}
        >
          {/* Portada */}
          <div
            className="relative h-48 overflow-hidden sm:h-64 lg:h-72"
            style={{
              backgroundColor: theme.backgroundColor,
            }}
          >
            {business.coverImageUrl ? (
              <Image
                src={business.coverImageUrl}
                alt={t.coverAlt(business.name)}
                fill
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1152px"
                className="object-cover"
              />
            ) : business.logoUrl ? (
              <div className="relative h-full w-full">
                <Image
                  src={business.logoUrl}
                  alt={t.logoAlt(business.name)}
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1152px"
                  className="object-contain p-10 sm:p-16"
                />
              </div>
            ) : (
              <div className="flex h-full items-center justify-center">
                <Scissors
                  size={72}
                  strokeWidth={1.2}
                  style={{
                    color: theme.primaryColor,
                  }}
                />
              </div>
            )}

            {/* Degradado inferior */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.5), transparent)",
              }}
            />
          </div>

          {/* Información del negocio */}
          <div className="p-5 sm:p-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <div
                  className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-[0.2em]"
                  style={{
                    color: theme.primaryColor,
                  }}
                >
                  <Scissors size={14} />
                  <span className="uppercase">{t.business}</span>
                </div>

                <h1
                  className="text-3xl font-semibold tracking-tight sm:text-4xl"
                  style={{
                    color: theme.primaryColor,
                  }}
                >
                  {business.name}
                </h1>

                {business.description && (
                  <p
                    className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-base"
                    style={{
                      opacity: 0.75,
                    }}
                  >
                    {business.description}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2.5 text-sm">
                {theme.showAddress && business.address && (
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      size={16}
                      className="mt-0.5 shrink-0"
                      style={{
                        color: theme.primaryColor,
                      }}
                    />
                    <a
                      href={mapsLink(business.address)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 hover:underline"
                      style={{ opacity: 0.75 }}
                    >
                      {business.address}
                    </a>
                  </div>
                )}

                {theme.showPhone && business.phone && (
                  <div className="flex items-center gap-2.5">
                    <Phone
                      size={16}
                      className="shrink-0"
                      style={{
                        color: theme.primaryColor,
                      }}
                    />
                    <a
                      href={`tel:${business.phone.replace(/[^\d+]/g, "")}`}
                      className="underline-offset-4 hover:underline"
                      style={{ opacity: 0.75 }}
                    >
                      {business.phone}
                    </a>
                  </div>
                )}

                {theme.showPhone && business.phone && whatsappLink(business.phone) && (
                  <a
                    href={whatsappLink(
                      business.phone,
                      t.whatsappText(business.name),
                    )!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
                    style={{
                      borderRadius: radius,
                      backgroundColor: "#25D366",
                      color: "#0b2e17",
                    }}
                  >
                    {t.whatsapp}
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Galería del local */}
        <ExpandableBusinessGallery
          photos={business.photos}
          radius={radius}
          theme={theme}
          businessName={business.name}
        />

        {/* Servicios */}
        <section id="servicios" className="mt-8 scroll-mt-6 sm:mt-12">
          <div className="mb-5">
            <div
              className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em]"
              style={{
                color: theme.primaryColor,
              }}
            >
              <Scissors size={14} />
              <span className="uppercase">{t.servicesEyebrow}</span>
            </div>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              {t.chooseService}
            </h2>

            <p
              className="mt-1.5 max-w-xl text-sm leading-relaxed"
              style={{
                opacity: 0.65,
              }}
            >
              {t.chooseServiceHint}
            </p>
          </div>

          {business.services.length === 0 ? (
            <div
              className="p-8 text-center"
              style={{
                borderRadius: radius,
                border: `1px solid ${theme.backgroundColor}`,
                backgroundColor: theme.surfaceColor,
              }}
            >
              <Scissors
                size={32}
                className="mx-auto mb-3"
                style={{
                  color: theme.primaryColor,
                }}
              />

              <p className="text-sm opacity-60">
                {t.noServices}
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {business.services.map((service) => (
                <article
                  key={service.id}
                  className="group flex flex-col justify-between border p-5 transition duration-200 hover:-translate-y-1 sm:p-6"
                  style={{
                    borderRadius: radius,
                    borderColor: theme.backgroundColor,
                    backgroundColor: theme.surfaceColor,
                  }}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-semibold leading-tight">
                        {service.name}
                      </h3>

                      {theme.showPrices && (
                        <span
                          className="shrink-0 text-base font-bold"
                          style={{
                            color: theme.primaryColor,
                          }}
                        >
                          $
                          {(service.priceInCents / 100).toLocaleString(
                            "es-AR",
                          )}
                        </span>
                      )}
                    </div>

                    {service.description && (
                      <p
                        className="mt-2 text-sm leading-relaxed"
                        style={{
                          opacity: 0.65,
                        }}
                      >
                        {service.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4">
                    <div
                      className="flex items-center gap-1.5 text-xs font-medium"
                      style={{
                        opacity: 0.6,
                      }}
                    >
                      <Clock size={14} />
                      {service.durationMinutes} min
                    </div>

                    <Link
                      href={`/reservar/${business.slug}/${service.id}`}
                      className="group/button inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold transition hover:opacity-90"
                      style={{
                        borderRadius: radius,
                        border: `1px solid ${theme.primaryColor}`,
                        backgroundColor: isOutlineButton
                          ? "transparent"
                          : theme.primaryColor,
                        color: isOutlineButton
                          ? theme.primaryColor
                          : theme.backgroundColor,
                      }}
                    >
                      {t.choose}

                      <ArrowRight
                        size={15}
                        className="transition-transform group-hover/button:translate-x-1"
                      />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Pie de página */}
        <footer
          className="mt-10 border-t py-6 text-center text-xs sm:mt-14"
          style={{
            borderColor: theme.surfaceColor,
            opacity: 0.5,
          }}
        >
          {t.footer}
        </footer>
      </div>
    </main>
  );
}