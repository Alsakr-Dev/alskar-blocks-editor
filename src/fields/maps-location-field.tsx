import { FieldLabel, type CustomField } from '@puckeditor/core'
import { MapPin, MapPinned, TriangleAlert, Search } from 'lucide-react'
import { Input } from '../ui/input'

export interface ParsedMapsLocation {
  kind: 'coords' | 'query' | 'unparsed'
  lat?: string
  lng?: string
  query?: string
  label: string
}

const COORDS_PAIR = /^\s*(-?\d{1,3}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)\s*$/
const AT_COORDS = /\/@(-?\d{1,3}\.\d+),(-?\d{1,3}\.\d+)(?:,(\d+)[zZ])?/
const DATA_COORDS = /!3d(-?\d{1,3}\.\d+)!4d(-?\d{1,3}\.\d+)/
const LL_PARAM = /[?&](?:ll|center|sll)=(-?\d{1,3}\.\d+),(-?\d{1,3}\.\d+)/
const Q_PARAM = /[?&](?:q|query|destination|daddr)=([^&#]+)/
const PLACE_NAME = /maps\/place\/([^/?#@]+)/
const IS_URL = /^https?:\/\//i

function coords(rawLat: string, rawLng: string): ParsedMapsLocation {
  return {
    kind: 'coords',
    lat: rawLat,
    lng: rawLng,
    label: `${rawLat}, ${rawLng}`,
  }
}

function parseMapsLocation(input: string): ParsedMapsLocation {
  const trimmed = (input || '').trim()
  if (!trimmed) {
    return { kind: 'unparsed', label: '' }
  }

  const pair = trimmed.match(COORDS_PAIR)
  if (pair) {
    return coords(pair[1], pair[2])
  }

  if (!IS_URL.test(trimmed)) {
    return { kind: 'query', query: trimmed, label: trimmed }
  }

  if (/maps\.app\.goo\.gl|^(https?:\/\/)?(?:www\.)?goo\.gl/i.test(trimmed)) {
    return { kind: 'unparsed', label: trimmed }
  }

  const dataCoords = trimmed.match(DATA_COORDS)
  if (dataCoords) {
    return coords(dataCoords[1], dataCoords[2])
  }

  const ll = trimmed.match(LL_PARAM)
  if (ll) {
    return coords(ll[1], ll[2])
  }

  const q = trimmed.match(Q_PARAM)
  if (q) {
    let params: URLSearchParams
    try {
      params = new URLSearchParams(`q=${q[1]}`)
    } catch {
      params = new URLSearchParams()
    }
    const qValue = params.get('q') || decodeURIComponent(q[1])
    const qPair = qValue.match(COORDS_PAIR)
    if (qPair) {
      return coords(qPair[1], qPair[2])
    }
    return { kind: 'query', query: qValue, label: qValue }
  }

  const at = trimmed.match(AT_COORDS)
  if (at) {
    return coords(at[1], at[2])
  }

  const place = trimmed.match(PLACE_NAME)
  if (place) {
    const name = decodeURIComponent(place[1]).replace(/\+/g, ' ').trim()
    return { kind: 'query', query: name, label: name }
  }

  return { kind: 'unparsed', label: trimmed }
}

const mapEmbedQuery = (loc: ParsedMapsLocation) => {
  if (loc.kind === 'coords' && loc.lat && loc.lng) return `${loc.lat},${loc.lng}`
  if (loc.kind === 'query' && loc.query) return loc.query
  return (loc.label || '').trim()
}

function MapsLocationFieldRender({
  value,
  onChange,
  label = 'Location',
  description = 'Type an address, paste coordinates (lat,lng), or paste a Google Maps share link.',
}: {
  value: string | undefined
  onChange: (val: string) => void
  label?: string
  description?: string
}) {
  const loc = parseMapsLocation(value || '')

  return (
    <FieldLabel label={label} icon={<MapPin className="w-3.5 h-3.5" />}>
      <div className="space-y-2 pt-1">
        <Input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g. Monas, Jakarta / -6.175392,106.827153 / paste Maps URL"
          className="h-9 text-xs bg-background"
        />

        <div
          className={`flex items-start gap-1.5 rounded-md border px-2 py-1.5 text-[11px] leading-tight ${
            loc.kind === 'coords'
              ? 'border-primary/30 bg-primary/5 text-primary'
              : loc.kind === 'query'
                ? 'border-border/70 bg-muted/50 text-muted-foreground'
                : value
                  ? 'border-destructive/30 bg-destructive/5 text-destructive'
                  : 'border-border/50 bg-muted/30 text-muted-foreground/70'
          }`}
        >
          {loc.kind === 'coords' ? (
            <MapPinned className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          ) : loc.kind === 'query' ? (
            <Search className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          ) : (
            <TriangleAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          )}
          <span className="min-w-0 break-words">
            {loc.kind === 'coords' ? (
              <>Exact pin at {loc.label}</>
            ) : loc.kind === 'query' ? (
              <>
                Search query: "{loc.label}" — if the name is ambiguous, paste a
                Maps link or coordinates instead
              </>
            ) : value ? (
              <>
                Could not parse this link (or short link). Open it in Google
                Maps, right-click the place, and copy the full URL or
                coordinates.
              </>
            ) : (
              'No location set yet.'
            )}
          </span>
        </div>

        {description && (
          <p className="text-[10px] text-muted-foreground/75 leading-tight">
            {description}
          </p>
        )}
      </div>
    </FieldLabel>
  )
}

export function createMapsLocationField(
  options: {
    label?: string
    description?: string
  } = {}
): CustomField<any> {
  const { label = 'Location', description } = options

  return {
    type: 'custom',
    label,
    render: ({ value, onChange }) => (
      <MapsLocationFieldRender
        value={value}
        onChange={onChange}
        label={label}
        description={description}
      />
    ),
  }
}

export { parseMapsLocation, mapEmbedQuery }
