import { useTranslations } from "next-intl";
import { WhatsAppIcon } from "@/components/storefront/whatsapp-icon";
import { whatsappUrl } from "@/lib/contact";

/** Floating WhatsApp bubble in the bottom-left corner of every page: one tap opens the store's chat. */
export function WhatsAppBubble({ number }: { number: string }) {
  const t = useTranslations("store.contact");
  return (
    <a
      href={whatsappUrl(number)}
      target="_blank"
      rel="noopener noreferrer"
      data-contact="whatsapp"
      aria-label={t("whatsapp")}
      className="fixed bottom-4 left-4 z-40 flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lift ring-1 ring-white/30 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <WhatsAppIcon className="size-8" />
    </a>
  );
}
