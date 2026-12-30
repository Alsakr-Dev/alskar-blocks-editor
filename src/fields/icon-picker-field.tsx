import { useMemo, useState } from 'react'
import { FieldLabel, type CustomField } from '@puckeditor/core'
import {
  Anchor, AlertCircle, ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight,
  Award, Bell, Bike, Bookmark, BookOpen, Box, Briefcase, Building2, Calendar,
  Camera, Car, Check, CheckCircle, CheckCircle2, ChevronDown, ChevronLeft,
  ChevronRight, ChevronUp, Clipboard, Clock, Code, Compass, Component, Copy,
  CreditCard, Cloud, Crown, Database, Dog, Cat, Bird, Fish, Download, Dumbbell,
  Edit, Edit2, ExternalLink, Eye, FileText, Filter, Flag, Flame, Folder, Gem,
  Gift, Globe, GraduationCap, Grid, Hammer, Handshake, Headphones, Heart,
  HeartPulse, HelpCircle, Home, Image as ImageIcon, Info, Key, Landmark, Laptop,
  Layers, Leaf, Lightbulb, Link, Lock, Mail, MapPin, Medal, Menu, MessageCircle,
  Mic, Minus, Monitor, Moon, MousePointerClick, Music, Package, Palette, Pause,
  PenTool, Percent, Phone, Pin, Plane, Play, Plus, Printer, Quote, Rocket,
  RefreshCw, Scissors, Search, Send, Server, Settings, Share2, Shield,
  ShieldCheck, ShoppingBag, ShoppingCart, Ship, SlidersHorizontal, Smartphone,
  Sparkles, Star, Stethoscope, Sun, Cpu, Tablet, Tag, Target, Terminal, ThumbsUp,
  ThumbsDown, Timer, Trash, Trash2, TrendingUp, Trophy, Truck, Unlock, Upload,
  User, Users, Video, Wifi, Wrench, X, XCircle, Zap,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '../utils'
import { Input } from '../ui/input'

export interface IconPickerOption {
  /** Stable value stored in Puck data (also the lucide component name). */
  value: string
  /** Human readable label shown in tooltips. */
  label: string
  icon: LucideIcon
}

/**
 * Curated lucide icon catalog. Icons are statically imported so the
 * library bundle stays tree-shakeable and no runtime lookup is needed.
 */
export const ICON_OPTIONS: IconPickerOption[] = [
  { value: 'Sparkles', label: 'Sparkles', icon: Sparkles },
  { value: 'Star', label: 'Star', icon: Star },
  { value: 'Heart', label: 'Heart', icon: Heart },
  { value: 'Zap', label: 'Zap', icon: Zap },
  { value: 'Flame', label: 'Flame', icon: Flame },
  { value: 'Rocket', label: 'Rocket', icon: Rocket },
  { value: 'Lightbulb', label: 'Lightbulb', icon: Lightbulb },
  { value: 'Award', label: 'Award', icon: Award },
  { value: 'Trophy', label: 'Trophy', icon: Trophy },
  { value: 'Target', label: 'Target', icon: Target },
  { value: 'TrendingUp', label: 'Trending Up', icon: TrendingUp },
  { value: 'Gem', label: 'Gem', icon: Gem },
  { value: 'Crown', label: 'Crown', icon: Crown },
  { value: 'Medal', label: 'Medal', icon: Medal },
  { value: 'Handshake', label: 'Handshake', icon: Handshake },
  { value: 'ArrowRight', label: 'Arrow Right', icon: ArrowRight },
  { value: 'ArrowLeft', label: 'Arrow Left', icon: ArrowLeft },
  { value: 'ArrowUp', label: 'Arrow Up', icon: ArrowUp },
  { value: 'ArrowDown', label: 'Arrow Down', icon: ArrowDown },
  { value: 'ArrowUpRight', label: 'Arrow Up Right', icon: ArrowUpRight },
  { value: 'ChevronRight', label: 'Chevron Right', icon: ChevronRight },
  { value: 'ChevronLeft', label: 'Chevron Left', icon: ChevronLeft },
  { value: 'ChevronDown', label: 'Chevron Down', icon: ChevronDown },
  { value: 'ChevronUp', label: 'Chevron Up', icon: ChevronUp },
  { value: 'Check', label: 'Check', icon: Check },
  { value: 'CheckCircle', label: 'Check Circle', icon: CheckCircle },
  { value: 'CheckCircle2', label: 'Check Circle 2', icon: CheckCircle2 },
  { value: 'X', label: 'X', icon: X },
  { value: 'XCircle', label: 'X Circle', icon: XCircle },
  { value: 'Plus', label: 'Plus', icon: Plus },
  { value: 'Minus', label: 'Minus', icon: Minus },
  { value: 'Menu', label: 'Menu', icon: Menu },
  { value: 'ThumbsUp', label: 'Thumbs Up', icon: ThumbsUp },
  { value: 'ThumbsDown', label: 'Thumbs Down', icon: ThumbsDown },
  { value: 'Info', label: 'Info', icon: Info },
  { value: 'AlertCircle', label: 'Alert Circle', icon: AlertCircle },
  { value: 'HelpCircle', label: 'Help Circle', icon: HelpCircle },
  { value: 'Quote', label: 'Quote', icon: Quote },
  { value: 'MessageCircle', label: 'Message', icon: MessageCircle },
  { value: 'Send', label: 'Send', icon: Send },
  { value: 'Search', label: 'Search', icon: Search },
  { value: 'Filter', label: 'Filter', icon: Filter },
  { value: 'SlidersHorizontal', label: 'Sliders', icon: SlidersHorizontal },
  { value: 'RefreshCw', label: 'Refresh', icon: RefreshCw },
  { value: 'ExternalLink', label: 'External Link', icon: ExternalLink },
  { value: 'Link', label: 'Link', icon: Link },
  { value: 'Share2', label: 'Share', icon: Share2 },
  { value: 'Download', label: 'Download', icon: Download },
  { value: 'Upload', label: 'Upload', icon: Upload },
  { value: 'Copy', label: 'Copy', icon: Copy },
  { value: 'Edit', label: 'Edit', icon: Edit },
  { value: 'Edit2', label: 'Edit 2', icon: Edit2 },
  { value: 'Trash', label: 'Trash', icon: Trash },
  { value: 'Trash2', label: 'Trash 2', icon: Trash2 },
  { value: 'Lock', label: 'Lock', icon: Lock },
  { value: 'Unlock', label: 'Unlock', icon: Unlock },
  { value: 'Key', label: 'Key', icon: Key },
  { value: 'Eye', label: 'Eye', icon: Eye },
  { value: 'Pin', label: 'Pin', icon: Pin },
  { value: 'Flag', label: 'Flag', icon: Flag },
  { value: 'Bookmark', label: 'Bookmark', icon: Bookmark },
  { value: 'Bell', label: 'Bell', icon: Bell },
  { value: 'User', label: 'User', icon: User },
  { value: 'Users', label: 'Users', icon: Users },
  { value: 'Home', label: 'Home', icon: Home },
  { value: 'Building2', label: 'Building', icon: Building2 },
  { value: 'Landmark', label: 'Landmark', icon: Landmark },
  { value: 'Briefcase', label: 'Briefcase', icon: Briefcase },
  { value: 'GraduationCap', label: 'Graduation', icon: GraduationCap },
  { value: 'Phone', label: 'Phone', icon: Phone },
  { value: 'Mail', label: 'Mail', icon: Mail },
  { value: 'MapPin', label: 'Map Pin', icon: MapPin },
  { value: 'Compass', label: 'Compass', icon: Compass },
  { value: 'Globe', label: 'Globe', icon: Globe },
  { value: 'Calendar', label: 'Calendar', icon: Calendar },
  { value: 'Clock', label: 'Clock', icon: Clock },
  { value: 'Timer', label: 'Timer', icon: Timer },
  { value: 'Settings', label: 'Settings', icon: Settings },
  { value: 'Wrench', label: 'Wrench', icon: Wrench },
  { value: 'Hammer', label: 'Hammer', icon: Hammer },
  { value: 'Scissors', label: 'Scissors', icon: Scissors },
  { value: 'PenTool', label: 'Pen Tool', icon: PenTool },
  { value: 'Palette', label: 'Palette', icon: Palette },
  { value: 'Camera', label: 'Camera', icon: Camera },
  { value: 'Image', label: 'Image', icon: ImageIcon },
  { value: 'Video', label: 'Video', icon: Video },
  { value: 'Music', label: 'Music', icon: Music },
  { value: 'Mic', label: 'Mic', icon: Mic },
  { value: 'Headphones', label: 'Headphones', icon: Headphones },
  { value: 'Play', label: 'Play', icon: Play },
  { value: 'Pause', label: 'Pause', icon: Pause },
  { value: 'Smartphone', label: 'Smartphone', icon: Smartphone },
  { value: 'Tablet', label: 'Tablet', icon: Tablet },
  { value: 'Laptop', label: 'Laptop', icon: Laptop },
  { value: 'Monitor', label: 'Monitor', icon: Monitor },
  { value: 'MousePointerClick', label: 'Mouse Click', icon: MousePointerClick },
  { value: 'Wifi', label: 'Wifi', icon: Wifi },
  { value: 'Cloud', label: 'Cloud', icon: Cloud },
  { value: 'Sun', label: 'Sun', icon: Sun },
  { value: 'Moon', label: 'Moon', icon: Moon },
  { value: 'Leaf', label: 'Leaf', icon: Leaf },
  { value: 'Dog', label: 'Dog', icon: Dog },
  { value: 'Cat', label: 'Cat', icon: Cat },
  { value: 'Bird', label: 'Bird', icon: Bird },
  { value: 'Fish', label: 'Fish', icon: Fish },
  { value: 'Dumbbell', label: 'Dumbbell', icon: Dumbbell },
  { value: 'Bike', label: 'Bike', icon: Bike },
  { value: 'Car', label: 'Car', icon: Car },
  { value: 'Plane', label: 'Plane', icon: Plane },
  { value: 'Ship', label: 'Ship', icon: Ship },
  { value: 'Anchor', label: 'Anchor', icon: Anchor },
  { value: 'ShoppingBag', label: 'Shopping Bag', icon: ShoppingBag },
  { value: 'ShoppingCart', label: 'Shopping Cart', icon: ShoppingCart },
  { value: 'CreditCard', label: 'Credit Card', icon: CreditCard },
  { value: 'Package', label: 'Package', icon: Package },
  { value: 'Truck', label: 'Truck', icon: Truck },
  { value: 'Tag', label: 'Tag', icon: Tag },
  { value: 'Gift', label: 'Gift', icon: Gift },
  { value: 'Percent', label: 'Percent', icon: Percent },
  { value: 'Shield', label: 'Shield', icon: Shield },
  { value: 'ShieldCheck', label: 'Shield Check', icon: ShieldCheck },
  { value: 'Stethoscope', label: 'Stethoscope', icon: Stethoscope },
  { value: 'HeartPulse', label: 'Heart Pulse', icon: HeartPulse },
  { value: 'Code', label: 'Code', icon: Code },
  { value: 'Terminal', label: 'Terminal', icon: Terminal },
  { value: 'Database', label: 'Database', icon: Database },
  { value: 'Server', label: 'Server', icon: Server },
  { value: 'Cpu', label: 'Cpu', icon: Cpu },
  { value: 'Layers', label: 'Layers', icon: Layers },
  { value: 'Grid', label: 'Grid', icon: Grid },
  { value: 'Box', label: 'Box', icon: Box },
  { value: 'Component', label: 'Component', icon: Component },
  { value: 'Folder', label: 'Folder', icon: Folder },
  { value: 'FileText', label: 'File Text', icon: FileText },
  { value: 'Clipboard', label: 'Clipboard', icon: Clipboard },
  { value: 'BookOpen', label: 'Book Open', icon: BookOpen },
  { value: 'Printer', label: 'Printer', icon: Printer },
]

const ICON_MAP = new Map(ICON_OPTIONS.map((option) => [option.value, option]))

/** Resolve a stored icon value to its catalog entry, falling back to Sparkles. */
export function resolveIconOption(value: string | undefined): IconPickerOption {
  return (value && ICON_MAP.get(value)) || ICON_MAP.get('Sparkles')!
}

function IconPickerFieldRender({
  value,
  onChange,
  label = 'Icon',
}: {
  value: string | undefined
  onChange: (val: string) => void
  label?: string
}) {
  const [query, setQuery] = useState('')
  const current = resolveIconOption(value)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return ICON_OPTIONS
    return ICON_OPTIONS.filter(
      (option) =>
        option.value.toLowerCase().includes(q) ||
        option.label.toLowerCase().includes(q)
    )
  }, [query])

  return (
    <FieldLabel label={label}>
      <div className="flex items-center gap-2 pt-1">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-muted/40 text-foreground">
          <current.icon size={16} strokeWidth={2} aria-hidden="true" />
        </div>
        <Input
          type="search"
          value={query}
          placeholder={`${current.label} — search icons…`}
          onChange={(e) => setQuery(e.target.value)}
          className="h-8 text-xs bg-background"
          aria-label="Search icons"
        />
      </div>
      <div
        role="listbox"
        aria-label="Icon list"
        className="mt-2 grid max-h-48 grid-cols-9 gap-1 overflow-y-auto rounded-md border border-border bg-background p-1.5"
      >
        {filtered.map((option) => {
          const isActive = option.value === current.value
          return (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={isActive}
              title={option.label}
              onClick={() => onChange(option.value)}
              className={cn(
                'flex h-7 w-full items-center justify-center rounded transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <option.icon size={15} strokeWidth={isActive ? 2.5 : 2} aria-hidden="true" />
            </button>
          )
        })}
        {filtered.length === 0 && (
          <p className="col-span-9 py-3 text-center text-[10px] text-muted-foreground">
            No icons match “{query}”
          </p>
        )}
      </div>
    </FieldLabel>
  )
}

/**
 * Searchable icon grid picker storing the lucide icon name as value.
 */
export function createIconPickerField(
  options: { label?: string } = {}
): CustomField<string | undefined> {
  return {
    type: 'custom',
    label: options.label || 'Icon',
    render: ({ value, onChange }) => (
      <IconPickerFieldRender value={value} onChange={onChange} label={options.label} />
    ),
  }
}
