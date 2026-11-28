import createImageUrlBuilder from '@sanity/image-url'
import type { Image } from 'sanity'
import { dataset, projectId } from './env'

const imageBuilder = projectId
  ? createImageUrlBuilder({
      projectId: projectId || '',
      dataset: dataset || '',
    })
  : null

export const urlForImage = (source: Image | any) => {
  if (!imageBuilder || !source) return null
  return imageBuilder.image(source).auto('format').fit('max')
}
export const urlForFile = (source: any) => {
  if (!source?.asset?._ref) return null
  const ref: string = source.asset._ref
  const match = ref.match(/^file-([a-zA-Z0-9]+)-(\w+)$/)
  if (!match) return null
  const [, id, ext] = match
  return `https://cdn.sanity.io/files/${projectId}/${dataset}/${id}.${ext}`
}
