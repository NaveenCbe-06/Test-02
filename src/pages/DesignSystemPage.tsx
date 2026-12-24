import { useState } from 'react';
import { Bookmark, BookOpen, Check, Compass, Home, Sparkles } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card, CardBody, CardFooter } from '../components/ui/Card';
import { FormField, Input, Select, Textarea } from '../components/ui/FormField';
import { Heading } from '../components/ui/Heading';
import { SearchInput } from '../components/ui/SearchInput';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ErrorState, LoadingState } from '../components/ui/StateViews';
import { usePageTitle } from '../hooks/usePageTitle';

const surfaceSwatches = [
  { name: 'Parchment', token: 'bg-parchment', hex: '#FAF5EE', role: 'Main app canvas' },
  { name: 'Cream', token: 'bg-cream', hex: '#FFFDF9', role: 'Cards & inputs' },
  { name: 'Sand', token: 'bg-sand', hex: '#F3ECE1', role: 'Soft sections & pills' },
  { name: 'Clay', token: 'bg-clay', hex: '#EBDCCB', role: 'Warm hover tint' },
  { name: 'Stone', token: 'bg-stone', hex: '#E4D8C8', role: 'Subtle borders' },
];

const accentSwatches = [
  { name: 'Terracotta', token: 'bg-terracotta', hex: '#C15435', role: 'Primary brand & CTAs' },
  { name: 'Terracotta Dark', token: 'bg-terracotta-dark', hex: '#9B3F25', role: 'Hover & eyebrow text' },
  { name: 'Indigo Dye', token: 'bg-indigo', hex: '#2C4468', role: 'Learning & shelves' },
  { name: 'Olive Sage', token: 'bg-sage', hex: '#3E6146', role: 'Beginner & completed' },
  { name: 'Marigold Ochre', token: 'bg-ochre', hex: '#B97E26', role: 'Warm highlights' },
];

const inkSwatches = [
  { name: 'Espresso Ink', token: 'bg-ink', hex: '#211B16', role: 'Headings & primary (~15:1)' },
  { name: 'Walnut Sepia', token: 'bg-sepia', hex: '#574D43', role: 'Body copy (~7.3:1)' },
  { name: 'Warm Taupe', token: 'bg-taupe', hex: '#6E6256', role: 'Metadata & helpers (~5.5:1)' },
];

export function DesignSystemPage() {
  usePageTitle('Design System');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [demoTab, setDemoTab] = useState<'overview' | 'guides' | 'saved'>('overview');
  const [demoChip, setDemoChip] = useState<'Textiles' | 'Ceramics' | 'Basketry'>('Textiles');
  const [demoSearch, setDemoSearch] = useState('');

  const handleCopy = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1500);
  };

  const renderSwatchGrid = (items: typeof surfaceSwatches) => (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {items.map((swatch) => (
        <button
          key={swatch.name}
          type="button"
          onClick={() => handleCopy(swatch.hex)}
          className="craft-card-interactive group overflow-hidden text-left cursor-pointer"
        >
          <div className={`h-20 w-full border-b border-stone/60 ${swatch.token}`} />
          <div className="p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-ink">{swatch.name}</span>
              {copiedHex === swatch.hex ? (
                <Check className="h-3.5 w-3.5 text-sage" aria-label="Copied" />
              ) : (
                <span className="text-[11px] font-mono text-taupe">{swatch.hex}</span>
              )}
            </div>
            <p className="mt-1 text-xs text-sepia">{swatch.role}</p>
          </div>
        </button>
      ))}
    </div>
  );

  return (
    <div className="space-y-14">
      <Card tone="featured" className="p-7 sm:p-11">
        <Heading
          as="h1"
          eyebrow="Visual Design System"
          lead="A warm, heritage-inspired palette with sunlit linen surfaces, earthy accents, generous spacing, and contemporary readability—crafted to feel like a welcoming studio rather than a museum catalog."
        >
          Craftora Design Language
        </Heading>
      </Card>

      {/* Palette */}
      <section className="space-y-8">
        <SectionHeader
          eyebrow="01 · Color Palette"
          title="Earthy surfaces, rich inks & natural dyes"
          description="Click any swatch to copy its hex value. All text combinations meet WCAG AA+ contrast."
        />
        <div className="space-y-6">
          <div>
            <h3 className="craft-h3 mb-3">Surfaces</h3>
            {renderSwatchGrid(surfaceSwatches)}
          </div>
          <div>
            <h3 className="craft-h3 mb-3">Heritage Accents</h3>
            {renderSwatchGrid(accentSwatches)}
          </div>
          <div>
            <h3 className="craft-h3 mb-3">Accessible Ink Scale</h3>
            {renderSwatchGrid(inkSwatches)}
          </div>
        </div>
      </section>

      {/* Typography */}
      <section className="space-y-6">
        <SectionHeader
          eyebrow="02 · Typography"
          title="Warm serif headings & friendly sans body"
          description="Fraunces brings crafted character to titles while Plus Jakarta Sans keeps lessons, forms, and UI effortless to scan."
        />
        <Card>
          <CardBody className="space-y-6">
            <div>
              <p className="craft-eyebrow mb-2">Eyebrow · 11px uppercase tracked</p>
              <p className="craft-h1">H1 Display — Crafted Stories</p>
            </div>
            <div className="border-t border-stone/60 pt-5">
              <Heading as="h2">H2 Section Heading — Exploring Natural Dyes</Heading>
            </div>
            <div className="border-t border-stone/60 pt-5">
              <Heading as="h3">H3 Card Title — Jaipur Block Printing</Heading>
            </div>
            <div className="border-t border-stone/60 pt-5 space-y-2 max-w-2xl">
              <p className="craft-lead">
                Lead paragraph — Friendly, generous line height designed to welcome curious beginners.
              </p>
              <p className="craft-body">
                Body text (14–16px, line-height 1.6) — Plain language paired with crisp contrast keeps
                reading relaxed across mobile and desktop screens.
              </p>
            </div>
          </CardBody>
        </Card>
      </section>

      {/* Buttons */}
      <section className="space-y-6">
        <SectionHeader
          eyebrow="03 · Buttons & Badges"
          title="Tactile controls with clear hierarchy"
          description="Rounded 14px controls with soft warm shadows and distinct primary, secondary, and quiet states."
        />
        <Card>
          <CardBody className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary">Primary Action</Button>
              <Button variant="secondary">Secondary Indigo</Button>
              <Button variant="soft">Soft Terracotta</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="primary" disabled>Disabled</Button>
            </div>
            <div className="flex flex-wrap items-center gap-3 border-t border-stone/60 pt-5">
              <Button size="sm">Small Button</Button>
              <Button size="md">Medium Button</Button>
              <Button size="lg">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Large Featured CTA
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 border-t border-stone/60 pt-5">
              <Badge tone="neutral">Neutral</Badge>
              <Badge tone="terracotta">Terracotta</Badge>
              <Badge tone="indigo">Indigo</Badge>
              <Badge tone="sage">Beginner · Complete</Badge>
              <Badge tone="ochre">Intermediate</Badge>
            </div>
          </CardBody>
        </Card>
      </section>

      {/* Cards */}
      <section className="space-y-6">
        <SectionHeader
          eyebrow="04 · Cards & Surfaces"
          title="Layered depth without cold grey drop shadows"
          description="Cards use warm tinted shadows, hairline stone borders, and generous 20–28px rounded corners."
        />
        <div className="grid gap-6 md:grid-cols-3">
          <Card tone="default">
            <CardBody>
              <p className="craft-eyebrow">Default</p>
              <h3 className="craft-h3 mt-1.5">Static Content Card</h3>
              <p className="craft-body mt-2">Clean elevated cream surface for guides, facts, and stats.</p>
            </CardBody>
          </Card>

          <Card tone="interactive">
            <CardBody>
              <p className="craft-eyebrow">Interactive</p>
              <h3 className="craft-h3 mt-1.5">Hover Me Gently</h3>
              <p className="craft-body mt-2">Subtle lift and warm shadow deepen invitingly on pointer hover.</p>
            </CardBody>
            <CardFooter className="text-xs text-taupe">Used on CraftCard & swatches</CardFooter>
          </Card>

          <Card tone="soft">
            <CardBody>
              <p className="craft-eyebrow">Soft Sand</p>
              <h3 className="craft-h3 mt-1.5">Secondary Grouping</h3>
              <p className="craft-body mt-2">Tinted sand container for notes, callouts, and quiet checklists.</p>
            </CardBody>
          </Card>
        </div>
      </section>

      {/* Forms */}
      <section className="space-y-6">
        <SectionHeader
          eyebrow="05 · Forms & Inputs"
          title="Relaxed spacing & reassuring focus states"
          description="Every input shares consistent border radii, clear labels, helpful captions, and terracotta focus rings."
        />
        <Card>
          <CardBody className="grid gap-5 md:grid-cols-2">
            <FormField id="ds-name" label="Collection shelf name" helper="Keep shelf names short and memorable.">
              <Input id="ds-name" placeholder="e.g. Weekend Inspiration" />
            </FormField>

            <FormField id="ds-region" label="Filter by region">
              <Select id="ds-region" defaultValue="South Asia">
                <option value="South Asia">South Asia</option>
                <option value="East Asia">East Asia</option>
                <option value="North Africa">North Africa</option>
              </Select>
            </FormField>

            <FormField id="ds-error" label="Example error state" error="Please enter at least 2 characters for the shelf name.">
              <Input id="ds-error" hasError aria-describedby="ds-error-error" defaultValue="A" />
            </FormField>

            <div className="space-y-1.5">
              <p className="craft-label">Search input</p>
              <SearchInput value={demoSearch} onChange={setDemoSearch} placeholder="Search indigo, clay, weaving..." />
            </div>

            <div className="md:col-span-2">
              <FormField id="ds-notes" label="Personal reflection">
                <Textarea id="ds-notes" rows={3} placeholder="Capture a color palette or technique you want to remember..." />
              </FormField>
            </div>
          </CardBody>
        </Card>
      </section>

      {/* Navigation */}
      <section className="space-y-6">
        <SectionHeader
          eyebrow="06 · Navigation & Chips"
          title="Pill navigation, segmented tabs & filter chips"
          description="Friendly rounded silhouettes signal approachable navigation across desktop headers and mobile views."
        />
        <Card>
          <CardBody className="space-y-6">
            <div>
              <p className="craft-label mb-2.5">Top Nav Pills</p>
              <div className="flex max-w-full flex-wrap gap-1.5 rounded-2xl border border-stone bg-parchment p-1.5 sm:w-fit sm:rounded-full">
                <span className="craft-nav-pill craft-nav-pill-active">
                  <Home className="h-4 w-4" aria-hidden="true" />
                  Home
                </span>
                <span className="craft-nav-pill">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  Explore
                </span>
                <span className="craft-nav-pill">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  Learn
                </span>
                <span className="craft-nav-pill">
                  <Bookmark className="h-4 w-4" aria-hidden="true" />
                  Collection
                </span>
              </div>
            </div>

            <div className="border-t border-stone/60 pt-5">
              <p className="craft-label mb-2.5">Segmented Tab Bar</p>
              <div className="craft-tab-bar">
                {(['overview', 'guides', 'saved'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setDemoTab(tab)}
                    className={`craft-tab capitalize ${demoTab === tab ? 'craft-tab-active' : ''}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-stone/60 pt-5">
              <p className="craft-label mb-2.5">Filter Chips</p>
              <div className="flex flex-wrap gap-2">
                {(['Textiles', 'Ceramics', 'Basketry'] as const).map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setDemoChip(chip)}
                    className={`craft-chip ${demoChip === chip ? 'craft-chip-active' : ''}`}
                  >
                    {chip}
                  </button>
                ))}
                <span className="craft-chip craft-chip-indigo-active">Active Indigo Shelf</span>
              </div>
            </div>
          </CardBody>
        </Card>
      </section>

      {/* Loading & Error States */}
      <section className="space-y-6">
        <SectionHeader
          eyebrow="07 · Feedback States"
          title="Loading & error states"
          description="Calm, informative fallback views that explain what happened and always offer a clear next action."
        />
        <ErrorState
          title="Couldn’t load craft details"
          description="This live state component shows how Craftora handles data-loading errors—with a clear retry button and safe route back home."
          detail="Sample error state demonstration"
          onRetry={() => {}}
        />
        <Card>
          <CardBody>
            <LoadingState label="Preview loading skeleton" cards={3} />
          </CardBody>
        </Card>
      </section>
    </div>
  );
}
