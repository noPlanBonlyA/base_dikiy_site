import { isFilled, site } from "@/content/site";
import { Logo } from "./Logo";

function Column({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-w-[220px] flex-col gap-2.5">
      <h2 className="label-caps text-muted">{title}</h2>
      {children}
    </div>
  );
}

export function Footer() {
  const phoneHref = `tel:${site.phone.replace(/[^\d+]/g, "")}`;

  return (
    <footer id="contacts" className="mt-auto border-t-2 border-line">
      <div className="container-site flex flex-col gap-10 pt-10 pb-8 sm:gap-12 sm:pt-14 sm:pb-10">
        <div className="flex flex-wrap justify-between gap-8 sm:gap-10">
          <Column title="База">
            <p className="text-[18px] font-bold">
              {site.city}, {site.district}
            </p>
            <p className="text-[16px] text-cream-2">
              {site.address} · {site.addressNote}
            </p>
          </Column>

          <Column title="Пиши">
            <a
              href={site.telegram.url}
              className="link-hover text-[18px] font-bold"
            >
              Telegram @{site.telegram.handle}
            </a>
            {isFilled(site.phone) ? (
              <a href={phoneHref} className="link-hover text-[16px] text-cream-2">
                {site.phone}
              </a>
            ) : (
              <p className="text-[16px] text-cream-2">{site.phone}</p>
            )}
          </Column>

          <Column title="Режим">
            <p className="text-[18px] font-bold">{site.hours}</p>
            <p className="text-[16px] text-cream-2">{site.guard}</p>
          </Column>
        </div>

        <p
          aria-hidden="true"
          className="whitespace-nowrap text-[clamp(44px,11.6vw,168px)] leading-[0.85] tracking-[-0.05em]"
        >
          <Logo className="tracking-[-0.05em]" />
        </p>

        <div className="flex flex-wrap justify-between gap-3 text-[14px] text-muted">
          <span>{site.tagline}</span>
          <span>{site.legal}</span>
        </div>
      </div>
    </footer>
  );
}
