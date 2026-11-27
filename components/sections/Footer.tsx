import { SITE } from "@/data/site";
import { LogoMark, Wordmark } from "../ui/Logo";

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer data-modal-inert className="relative z-10 border-t border-white/5 bg-coal">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark className="size-8" />
            <Wordmark className="text-xl" />
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/55">{SITE.description}</p>
          {SITE.trendyolUrl && (
            <a
              href={SITE.trendyolUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost mt-5 px-5 py-2.5 text-sm"
            >
              Trendyol mağazamız
            </a>
          )}
        </div>

        <div>
          <h3 className="field-label">Ziyaret</h3>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            <li>{SITE.address}</li>
            <li>{SITE.hours}</li>
            {SITE.phone && (
              <li>
                <a href={`tel:${SITE.phone.replace(/[^\d+]/g, "")}`} className="hover:text-amber">
                  {SITE.phone}
                </a>
              </li>
            )}
            {SITE.instagram && (
              <li>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber"
                >
                  Instagram
                </a>
              </li>
            )}
          </ul>
        </div>

        <div>
          <h3 className="field-label">Keşfet</h3>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            <li>
              <a href="#hikaye" className="hover:text-amber">
                Hikâyemiz
              </a>
            </li>
            <li>
              <a href="#tasarla" className="hover:text-amber">
                Kaseni Tasarla
              </a>
            </li>
            <li>
              <a href="#menu" className="hover:text-amber">
                Menü & Fiyatlar
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-cream/40 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
          <p>© {YEAR} NoodlePark. Tüm hakları saklıdır.</p>
          <p>Afiyet olsun.</p>
        </div>
      </div>
    </footer>
  );
}
