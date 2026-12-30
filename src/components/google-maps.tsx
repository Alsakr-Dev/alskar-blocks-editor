import { FieldTab, type ComponentConfig } from '@puckeditor/core'
import { MapPin } from 'lucide-react'
import type { GoogleMapsProps } from '../types'
import { cn } from '../utils'
import { mapEmbedQuery, parseMapsLocation } from '../fields/maps-location-field'
import { createMapsLocationField } from '../fields/maps-location-field'

const heightClasses: Record<string, string> = {
  sm: 'h-64',
  md: 'h-96',
  lg: 'h-[32rem]',
  xl: 'h-[40rem]',
  '2xl': 'h-[48rem]',
}

const maxWidthClasses: Record<string, string> = {
  full: 'max-w-full',
  '5xl': 'max-w-5xl',
  '4xl': 'max-w-4xl',
  '3xl': 'max-w-3xl',
  '2xl': 'max-w-2xl',
}

const paddingClasses: Record<string, string> = {
  none: 'py-0',
  sm: 'py-4',
  md: 'py-8',
  lg: 'py-12',
}

const radiusClasses: Record<string, string> = {
  none: 'rounded-none',
  sm: 'rounded-sm',
  md: 'rounded-md',
  xl: 'rounded-xl',
  full: 'rounded-2xl',
}

function buildEmbedUrl(embedQuery: string, zoom: string) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(
    embedQuery
  )}&z=${encodeURIComponent(zoom)}&output=embed&hl=en`
}

function GoogleMapsRender({
  address = '',
  zoom = '14',
  height = 'md',
  maxWidth = 'full',
  paddingY = 'md',
  rounded = 'md',
}: GoogleMapsProps) {
  const safeAddress = (address || '').trim()
  const loc = parseMapsLocation(safeAddress)
  const embedQuery = mapEmbedQuery(loc)

  return (
    <div
      className={cn(
        'w-full mx-auto px-4 sm:px-6',
        maxWidthClasses[maxWidth] || 'max-w-full',
        paddingClasses[paddingY] || 'py-8'
      )}
    >
      {embedQuery ? (
        <iframe
          src={buildEmbedUrl(embedQuery, zoom || '14')}
          title={`Google Maps - ${loc.label || safeAddress}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className={cn(
            'w-full border-0 overflow-hidden bg-muted',
            heightClasses[height] || 'h-96',
            radiusClasses[rounded] || 'rounded-md'
          )}
        />
      ) : (
        <div
          className={cn(
            'w-full flex flex-col items-center justify-center gap-2 bg-muted border border-dashed rounded-sm',
            heightClasses[height] || 'h-96'
          )}
        >
          <MapPin className="size-6 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            Enter an address, coordinates (lat,lng), or paste a Google Maps link.
          </p>
        </div>
      )}
    </div>
  )
}

export const GoogleMaps: ComponentConfig<GoogleMapsProps> = {
  label: 'Google Maps',
  fields: {
    address: createMapsLocationField({
      label: 'Address / Place',
      description:
        'Accepts a place name, coordinates (lat,lng), or a full Google Maps share link for an exact pin.',
    }),
    zoom: {
      type: 'select',
      label: 'Zoom Level',
      options: [
        { label: 'World (3)', value: '3' },
        { label: 'Country (5)', value: '5' },
        { label: 'City (9)', value: '9' },
        { label: 'Street (13)', value: '13' },
        { label: 'Building (15)', value: '15' },
        { label: 'Detail (17)', value: '17' },
        { label: 'Max (20)', value: '20' },
      ],
    },
    height: {
      type: 'select',
      label: 'Map Height',
      options: [
        { label: 'Small', value: 'sm' },
        { label: 'Medium (default)', value: 'md' },
        { label: 'Large', value: 'lg' },
        { label: 'Extra Large', value: 'xl' },
        { label: 'Full Screen', value: '2xl' },
      ],
    },
    maxWidth: {
      type: 'select',
      label: 'Container Width',
      options: [
        { label: 'Full Width', value: 'full' },
        { label: 'Extra Large', value: '5xl' },
        { label: 'Large', value: '4xl' },
        { label: 'Medium', value: '3xl' },
        { label: 'Compact', value: '2xl' },
      ],
    },
    paddingY: {
      type: 'select',
      label: 'Vertical Padding',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Small', value: 'sm' },
        { label: 'Standard', value: 'md' },
        { label: 'Large', value: 'lg' },
      ],
    },
    rounded: {
      type: 'select',
      label: 'Corner Radius',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Small', value: 'sm' },
        { label: 'Medium', value: 'md' },
        { label: 'Large', value: 'xl' },
        { label: 'Full', value: 'full' },
      ],
    },
  },
  renderFields: ({ fields }) => (
    <>
      <FieldTab label="Content">
        {fields.address}
        {fields.zoom}
      </FieldTab>
      <FieldTab label="Style">
        {fields.height}
        {fields.rounded}
      </FieldTab>
      <FieldTab label="Advanced">
        {fields.maxWidth}
        {fields.paddingY}
      </FieldTab>
    </>
  ),
  defaultProps: {
    address: 'Monas, Jakarta, Indonesia',
    zoom: '15',
    height: 'md',
    maxWidth: 'full',
    paddingY: 'md',
    rounded: 'md',
  },
  render: GoogleMapsRender,
}
