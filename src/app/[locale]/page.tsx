import { useTranslations } from "next-intl"

export default function page() {
  const t = useTranslations('blog')
  return (
    <div>
      <h1>{t('name')}</h1>
    </div>
  )
}
