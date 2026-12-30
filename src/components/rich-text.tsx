import * as React from 'react'
import { createPortal } from 'react-dom'
import { FieldTab, RichTextMenu, type ComponentConfig } from '@puckeditor/core'
import { Color } from '@tiptap/extension-color'
import { TextStyle } from '@tiptap/extension-text-style'
import type { Editor } from '@tiptap/core'
import { Link2, Palette, RotateCcw, Unlink } from 'lucide-react'
import type { RichTextProps } from '../types'
import { createColorPickerField, TEXT_COLOR_PRESETS } from '../fields/color-picker-field'
import { Input } from '../ui/input'
import { cn, isLightColor, normalizeLinkHref } from '../utils'

const maxWidthClasses: Record<string, string> = {
  full: 'max-w-full',
  '6xl': 'max-w-6xl',
  '5xl': 'max-w-5xl',
  '4xl': 'max-w-4xl',
  '3xl': 'max-w-3xl',
  '2xl': 'max-w-2xl',
}

const paddingClasses: Record<string, string> = {
  none: 'py-0',
  sm: 'py-3',
  md: 'py-6',
  lg: 'py-10',
}

const alignClasses: Record<string, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
  justify: 'text-justify',
}

const fontSizeClasses: Record<string, string> = {
  sm: 'prose-sm text-sm leading-normal',
  base: 'prose-base text-base leading-relaxed',
  lg: 'prose-lg text-lg leading-relaxed',
  xl: 'prose-xl text-xl leading-loose',
}

const INLINE_COLOR_PRESETS = TEXT_COLOR_PRESETS.filter((preset) => Boolean(preset.value))

const POPOVER_OVERLAY_Z = 99998
const POPOVER_Z = 99999

const menuPanelStyle: React.CSSProperties = {
  background: 'var(--puck-color-surface, #ffffff)',
  border: '1px solid var(--puck-color-border, #e2e8f0)',
  boxShadow: '0 12px 28px rgba(15, 23, 42, 0.18)',
  color: 'var(--puck-color-text, inherit)',
}

function usePopoverPosition(
  triggerRef: React.RefObject<HTMLElement | null>,
  open: boolean,
  width: number,
  estimatedHeight: number
) {
  const [coords, setCoords] = React.useState<{ top: number; left: number }>({ top: 0, left: 0 })

  React.useLayoutEffect(() => {
    if (!open || !triggerRef.current) return

    const updatePosition = () => {
      const el = triggerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const padding = 8

      let top = rect.bottom + 6
      if (top + estimatedHeight > window.innerHeight - padding && rect.top - estimatedHeight > padding) {
        top = rect.top - estimatedHeight - 6
      }

      let left = rect.right - width
      if (left < padding) left = padding
      if (left + width > window.innerWidth - padding) {
        left = window.innerWidth - width - padding
      }

      setCoords((prev) => (prev.top === top && prev.left === left ? prev : { top, left }))
    }

    updatePosition()
    window.addEventListener('resize', updatePosition)
    window.addEventListener('scroll', updatePosition, true)
    return () => {
      window.removeEventListener('resize', updatePosition)
      window.removeEventListener('scroll', updatePosition, true)
    }
  }, [open, triggerRef, width, estimatedHeight])

  return coords
}

/**
 * Shared popover shell: full-screen click-away overlay + positioned panel.
 * `open` only becomes true from a client-side click, so no SSR guard needed.
 */
function Popover({
  triggerRef,
  open,
  onClose,
  width,
  estimatedHeight,
  children,
}: {
  triggerRef: React.RefObject<HTMLElement | null>
  open: boolean
  onClose: () => void
  width: number
  estimatedHeight: number
  children: React.ReactNode
}) {
  const coords = usePopoverPosition(triggerRef, open, width, estimatedHeight)

  React.useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose()
      }
    }
    document.addEventListener('keydown', onKeyDown, true)
    return () => document.removeEventListener('keydown', onKeyDown, true)
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <>
      <div
        className="fixed inset-0"
        style={{ zIndex: POPOVER_OVERLAY_Z }}
        onMouseDown={(event) => event.preventDefault()}
        onClick={(event) => {
          event.stopPropagation()
          onClose()
        }}
      />
      <div
        role="dialog"
        className="fixed rounded-lg p-2.5 shadow-xl animate-in fade-in zoom-in-95 duration-100"
        style={{
          ...menuPanelStyle,
          zIndex: POPOVER_Z,
          width: `${width}px`,
          top: `${coords.top}px`,
          left: `${coords.left}px`,
        }}
        onMouseDown={(event) => event.stopPropagation()}
        onClick={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </>,
    document.body
  )
}

type ToolbarControlProps = {
  editor: Editor | null
  readOnly: boolean
}

function LinkControl({ editor, readOnly }: ToolbarControlProps) {
  const [open, setOpen] = React.useState(false)
  const [href, setHref] = React.useState('')
  const triggerRef = React.useRef<HTMLDivElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const close = React.useCallback(() => setOpen(false), [])

  const isActive = Boolean(editor?.isActive('link'))
  const currentHref = editor?.getAttributes('link').href as string | undefined

  React.useEffect(() => {
    if (!open) return
    setHref(currentHref || '')
    const timer = window.setTimeout(() => inputRef.current?.focus(), 0)
    return () => window.clearTimeout(timer)
  }, [open, currentHref])

  const applyLink = () => {
    if (!editor) return
    const nextHref = normalizeLinkHref(href)

    if (!nextHref) {
      editor.chain().focus().extendMarkRange('link').unsetLink().run()
    } else if (editor.isActive('link')) {
      editor.chain().focus().extendMarkRange('link').setLink({ href: nextHref }).run()
    } else if (editor.state.selection.empty) {
      editor
        .chain()
        .focus()
        .insertContent({
          type: 'text',
          text: nextHref,
          marks: [{ type: 'link', attrs: { href: nextHref } }],
        })
        .run()
    } else {
      editor.chain().focus().setLink({ href: nextHref }).run()
    }

    close()
  }

  const removeLink = () => {
    editor?.chain().focus().extendMarkRange('link').unsetLink().run()
    close()
  }

  return (
    <div
      ref={triggerRef}
      className="relative flex items-center"
      onMouseDown={(event) => {
        // Prevent losing text selection in editor when clicking toolbar link button
        event.preventDefault()
      }}
    >
      <RichTextMenu.Control
        icon={<Link2 className="w-4 h-4" />}
        title={isActive ? 'Edit link' : 'Insert link'}
        active={isActive || open}
        disabled={readOnly || !editor}
        onClick={(event) => {
          event.stopPropagation()
          setOpen((value) => !value)
        }}
      />

      <Popover
        triggerRef={triggerRef}
        open={open}
        onClose={close}
        width={288}
        estimatedHeight={96}
      >
        <div className="flex items-center gap-1.5">
          <Input
            ref={inputRef}
            type="url"
            aria-label="Link URL"
            value={href}
            onChange={(event) => setHref(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault()
                applyLink()
              }
            }}
            placeholder="https://example.com"
            className="h-8 text-xs"
          />
          <button
            type="button"
            onClick={applyLink}
            className="h-8 shrink-0 rounded-md bg-primary px-2.5 text-xs font-medium text-primary-foreground cursor-pointer transition-opacity hover:opacity-90"
          >
            Apply
          </button>
        </div>
        {isActive && (
          <button
            type="button"
            onClick={removeLink}
            className="mt-1.5 flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-xs text-destructive transition-colors cursor-pointer hover:bg-muted"
          >
            <Unlink className="w-3.5 h-3.5" />
            Remove link
          </button>
        )}
      </Popover>
    </div>
  )
}

/** Expand 3-digit hex to 6 digits; fall back to black for any other format. */
function toPickerColor(color: string) {
  if (/^#[0-9a-f]{6}$/i.test(color)) return color
  const three = /^#([0-9a-f]{3})$/i.exec(color)
  if (three) {
    const [r, g, b] = three[1].split('')
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase()
  }
  return '#000000'
}

function TextColorControl({ editor, readOnly }: ToolbarControlProps) {
  const [open, setOpen] = React.useState(false)
  const triggerRef = React.useRef<HTMLDivElement>(null)
  const close = React.useCallback(() => setOpen(false), [])

  const currentColor = (editor?.getAttributes('textStyle').color as string | undefined) || ''

  const applyColor = (color: string, closeAfter = true) => {
    if (!editor) return
    if (!color || color === 'transparent') {
      editor.chain().focus().unsetColor().run()
    } else {
      editor.chain().focus().setColor(color).run()
    }
    if (closeAfter) close()
  }

  return (
    <div
      ref={triggerRef}
      className="relative flex items-center"
      onMouseDown={(event) => {
        // Crucial: prevent editor blur when clicking the palette button
        event.preventDefault()
      }}
    >
      <RichTextMenu.Control
        icon={
          <span className="relative inline-flex h-4 w-4 items-center justify-center pointer-events-none">
            <Palette className="w-4 h-4" />
            <span
              className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full"
              style={{
                backgroundColor: currentColor || 'currentColor',
                opacity: currentColor ? 1 : 0.35,
              }}
            />
          </span>
        }
        title="Text color"
        active={open || Boolean(currentColor)}
        disabled={readOnly || !editor}
        onClick={(event) => {
          event.stopPropagation()
          setOpen((value) => !value)
        }}
      />

      <Popover
        triggerRef={triggerRef}
        open={open}
        onClose={close}
        width={224}
        estimatedHeight={140}
      >
        <div className="grid grid-cols-5 gap-1.5">
          <button
            type="button"
            title="Default color"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => applyColor('')}
            className="flex h-7 w-7 items-center justify-center rounded-md border border-border/70 bg-background text-[11px] font-semibold text-foreground transition-transform cursor-pointer hover:scale-105"
          >
            A
          </button>
          {INLINE_COLOR_PRESETS.map((preset) => {
            const active = currentColor.toLowerCase() === preset.value.toLowerCase()
            const isLight = isLightColor(preset.value)

            return (
              <button
                key={preset.value}
                type="button"
                title={preset.label}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => applyColor(preset.value)}
                className={cn(
                  'flex h-7 w-7 items-center justify-center rounded-md border transition-transform cursor-pointer hover:scale-105',
                  active ? 'border-foreground scale-105 shadow-xs' : 'border-border/70'
                )}
                style={{ backgroundColor: preset.value }}
              >
                {active && (
                  <span
                    className={cn(
                      'block h-2.5 w-2.5 rounded-full',
                      isLight ? 'bg-black' : 'bg-white'
                    )}
                  />
                )}
              </button>
            )
          })}
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-1.5 border-t border-border/70 pt-2">
          <label
            className="flex items-center gap-1.5 text-[10px] text-muted-foreground cursor-pointer select-none hover:text-foreground transition-colors"
            title="Pick a custom color"
          >
            <input
              type="color"
              aria-label="Custom text color"
              // Keep the popover open while dragging the native picker so the
              // user can preview the color before closing.
              value={toPickerColor(currentColor)}
              onChange={(event) => applyColor(event.target.value, false)}
              className="h-6 w-6 rounded border border-border/70 bg-transparent p-0 cursor-pointer"
            />
            Custom
          </label>
          <button
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => applyColor('')}
            className="flex items-center gap-1 rounded-md px-1.5 py-1 text-[10px] text-muted-foreground transition-colors cursor-pointer hover:bg-muted hover:text-foreground"
            title="Reset text color"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        </div>
      </Popover>
    </div>
  )
}

type RichTextMenuRenderProps = {
  children: React.ReactNode
  editor: Editor | null
  readOnly: boolean
}

function RichTextToolbar({ children, editor, readOnly }: RichTextMenuRenderProps) {
  return (
    <RichTextMenu>
      {children}
      <RichTextMenu.Group>
        <RichTextMenu.BulletList />
        <RichTextMenu.OrderedList />
        <LinkControl editor={editor} readOnly={readOnly} />
        <TextColorControl editor={editor} readOnly={readOnly} />
      </RichTextMenu.Group>
    </RichTextMenu>
  )
}

/** Detect placeholder-worthy content, including legacy HTML strings like `<p></p>`. */
function isEmptyContent(content: RichTextProps['content']) {
  if (!content) return true
  if (typeof content !== 'string') return false
  if (/<(img|video|iframe|audio|table)\b/i.test(content)) return false
  return content.replace(/<[^>]*>/g, '').trim() === ''
}

function TextEditorRender({
  content,
  align = 'left',
  fontSize = 'base',
  textColor,
  maxWidth = '4xl',
  paddingY = 'md',
}: RichTextProps) {
  // NOTE: with a Puck `richtext` field, `content` arrives here already
  // transformed into a rendered React element (Puck's RichTextRender), so it
  // must be rendered as a node — never treated as a string. Legacy/default
  // data may still hold an HTML string; Puck's renderer handles that too.
  const isEmpty = isEmptyContent(content)

  const isCustomColor = Boolean(textColor && textColor !== 'transparent')
  const customStyle: React.CSSProperties = isCustomColor ? { color: textColor } : {}

  return (
    <div
      className={cn(
        'w-full mx-auto px-4 sm:px-6',
        maxWidthClasses[maxWidth] || maxWidthClasses['4xl'],
        paddingClasses[paddingY] || paddingClasses.md
      )}
    >
      {isEmpty ? (
        <div className="rounded-md border border-dashed border-border/80 p-6 text-center text-sm text-muted-foreground bg-muted/20 select-none">
          Click here to write content directly in the canvas, or use the text editor panel...
        </div>
      ) : (
        <div
          style={{
            ...customStyle,
            ...(isCustomColor
              ? ({
                  '--tw-prose-body': textColor,
                  '--tw-prose-headings': textColor,
                  '--tw-prose-lead': textColor,
                  '--tw-prose-bold': textColor,
                  '--tw-prose-links': textColor,
                  '--tw-prose-quotes': textColor,
                  '--tw-prose-quote-borders': textColor,
                  '--tw-prose-bullets': textColor,
                  '--tw-prose-counters': textColor,
                  '--tw-prose-code': textColor,
                  '--tw-prose-captions': textColor,
                  '--tw-prose-hr': textColor,
                  '--tw-prose-th-borders': textColor,
                  '--tw-prose-td-borders': textColor,
                } as React.CSSProperties)
              : {}),
          }}
          className={cn(
            'prose dark:prose-invert max-w-none text-foreground transition-colors',
            '[&_a]:text-primary [&_a]:underline [&_a]:hover:opacity-80',
            '[&_blockquote]:border-l-4 [&_blockquote]:border-primary/60 [&_blockquote]:pl-4 [&_blockquote]:italic',
            '[&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6',
            '[&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded-md [&_code]:text-xs [&_code]:font-mono',
            alignClasses[align] || alignClasses.left,
            fontSizeClasses[fontSize] || fontSizeClasses.base
          )}
        >
          {content}
        </div>
      )}
    </div>
  )
}

export const RichText: ComponentConfig<RichTextProps> = {
  label: 'Text Editor',
  fields: {
    content: {
      type: 'richtext',
      label: 'Text Content',
      // Inline editing: konten langsung editabel di canvas (default Puck true,
      // dibuat eksplisit agar perilaku jelas).
      contentEditable: true,
      options: {
        link: {
          openOnClick: false,
          autolink: true,
          linkOnPaste: true,
          defaultProtocol: 'https',
          HTMLAttributes: {
            rel: 'noopener noreferrer nofollow',
            target: '_blank',
          },
        },
      },
      tiptap: {
        extensions: [
          TextStyle,
          Color.configure({ types: ['textStyle'] }),
        ],
      },
      renderMenu: (props) => <RichTextToolbar {...props} />,
      renderInlineMenu: (props) => <RichTextToolbar {...props} />,
    },
    align: {
      type: 'radio',
      label: 'Text Alignment',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
        { label: 'Right', value: 'right' },
        { label: 'Justify', value: 'justify' },
      ],
    },
    fontSize: {
      type: 'select',
      label: 'Font Size',
      options: [
        { label: 'Small (14px)', value: 'sm' },
        { label: 'Standard (16px)', value: 'base' },
        { label: 'Large (18px)', value: 'lg' },
        { label: 'Extra Large (20px)', value: 'xl' },
      ],
    },
    textColor: createColorPickerField({
      label: 'Text Color',
      presets: TEXT_COLOR_PRESETS,
    }),
    maxWidth: {
      type: 'select',
      label: 'Container Width',
      options: [
        { label: 'Full Width', value: 'full' },
        { label: 'Extra Wide (6xl)', value: '6xl' },
        { label: 'Wide (5xl)', value: '5xl' },
        { label: 'Standard (4xl)', value: '4xl' },
        { label: 'Compact (3xl)', value: '3xl' },
        { label: 'Small (2xl)', value: '2xl' },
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
  },
  renderFields: ({ fields }) => (
    <>
      <FieldTab label="Content">
        {fields.content}
      </FieldTab>
      <FieldTab label="Style">
        {fields.align}
        {fields.fontSize}
        {fields.textColor}
      </FieldTab>
      <FieldTab label="Advanced">
        {fields.maxWidth}
        {fields.paddingY}
      </FieldTab>
    </>
  ),
  defaultProps: {
    content:
      '<p>Tulis atau tempel teks Anda di sini. Anda dapat menggunakan format <strong>tebal</strong>, <em>miring</em>, <u>garis bawah</u>, tautan link, daftar berpoin, dan banyak lagi.</p>',
    align: 'left',
    fontSize: 'base',
    maxWidth: '4xl',
    paddingY: 'md',
  },
  render: TextEditorRender,
}

// Backward compatibility / alias
export const Text = RichText
