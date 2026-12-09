import { useTranslations } from "next-intl";
import { WhatsAppIcon } from "@/components/storefront/whatsapp-icon";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { telUrl, whatsappUrl } from "@/lib/contact";

type WhatsAppButtonProps = {
  number: string;
  message?: string;
  label?: string;
  className?: string;
  /** Kept so existing callers still compile: the WhatsApp button is always green. */
  variant?: "primary" | "secondary" | "accent";
  /** The product the visitor is asking about, for the statistics. */
  productId?: string;
};

/** Opens a WhatsApp chat, optionally with a message about a product. */
export function WhatsAppButton({
  number,
  message,
  label,
  className,
  productId,
}: WhatsAppButtonProps) {
  const t = useTranslations("store.contact");
  return (
    <a
      href={whatsappUrl(number, message)}
      target="_blank"
      rel="noopener noreferrer"
      data-contact="whatsapp"
      data-product={productId}
      className={cn(buttonClass("primary"), "bg-whatsapp text-white hover:bg-whatsapp-dark", className)}
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      {label ?? t("whatsapp")}
    </a>
  );
}

export function CallButton({
  phone,
  className,
  variant = "secondary",
  productId,
}: {
  phone: string;
  className?: string;
  variant?: "primary" | "secondary" | "accent";
  productId?: string;
}) {
  const t = useTranslations("store.contact");
  return (
    <a
      href={telUrl(phone)}
      data-contact="phone"
      data-product={productId}
      className={cn(buttonClass(variant), className)}
    >
      {t("call")}
    </a>
  );
}
