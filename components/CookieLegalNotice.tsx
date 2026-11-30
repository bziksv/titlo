import Link from "next/link";

type Props = {
  className?: string;
  linkClassName?: string;
  /** Ссылки в новой вкладке (как на эталоне almamed) */
  openInNewTab?: boolean;
};

const DEFAULT_LINK =
  "text-brand-600 underline-offset-2 hover:text-brand-700 hover:underline";

/**
 * Текст согласия cookies / ПДн / рекомендательных технологий (подвал и баннер).
 * Эталон формулировки: almamed.su.
 */
export function CookieLegalNotice({
  className,
  linkClassName = DEFAULT_LINK,
  openInNewTab = false,
}: Props) {
  const linkProps = openInNewTab
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};

  return (
    <p className={className}>
      Мы используем файлы{" "}
      <Link href="/legal/doc/cookies-policy/" className={linkClassName} {...linkProps}>
        cookies
      </Link>{" "}
      для персонализации рекламы и анализа трафика. Продолжая использовать сайт, вы даёте{" "}
      <Link
        href="/legal/doc/personal-data-consent/"
        className={linkClassName}
        {...linkProps}
      >
        согласие на обработку персональных данных
      </Link>{" "}
      и подтверждаете, что ознакомлены с{" "}
      <Link href="/legal/doc/privacy-policy/" className={linkClassName} {...linkProps}>
        политикой обработки персональных данных
      </Link>{" "}
      и правилами использования{" "}
      <Link
        href="/legal/doc/recommendation-rules/"
        className={linkClassName}
        {...linkProps}
      >
        рекомендательных технологий
      </Link>
      . Вы можете отключить cookies в настройках браузера.
    </p>
  );
}
