import { useEffect } from 'react'

type DocumentMetaOptions = {
  title: string
  description: string
}

const baseTitle = 'Sierra Apex Wealth Advisors'

export function useDocumentMeta({ title, description }: DocumentMetaOptions) {
  useEffect(() => {
    const previousTitle = document.title
    const metaDescription =
      document.querySelector<HTMLMetaElement>('meta[name="description"]') ??
      document.createElement('meta')

    if (!metaDescription.name) {
      metaDescription.name = 'description'
      document.head.appendChild(metaDescription)
    }

    const previousDescription = metaDescription.content

    document.title = `${title} | ${baseTitle}`
    metaDescription.content = description

    return () => {
      document.title = previousTitle
      metaDescription.content = previousDescription
    }
  }, [description, title])
}
