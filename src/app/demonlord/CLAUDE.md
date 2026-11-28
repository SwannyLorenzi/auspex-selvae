# Demonlord — Shadow of the Demon Lord Character Sheet

Rules, data structures, and conventions for managing character sheets in the Shadow of the Demon Lord TTRPG character sheet application.

## Copyright Guidelines

- **PDF sourcebooks are copyrighted material** — they stay local only, never committed to git.
- **Mechanical rules (formulas, tables, structures)** are not copyrightable — they are ideas/gameplay mechanics. Safe to index and use.
- **Names of traditions, ancestries, classes, spells, talents** are factual references — safe to list and index.
- **Full spell/talent descriptions** may only be copied into character sheet files (`characters/*.ts`), limited to what each character actually uses.
- **Never copy** narrative text, lore, flavor text, or illustrations into code or documentation.

## Game Overview

Shadow of the Demon Lord (Demon Core engine, Free League Publishing) is a dark fantasy TTRPG. This application provides interactive character sheets for gameplay.

### Core Mechanics

| Rule | Formula |
|------|---------|
| **Modifier** | `Modifier = Base Value - 10` (range: -10 to +10) |
| **Health (Santé)** | `Force + level bonuses` |
| **Healing Rate** | `Health / 4` per minute |
| **Defense (Défense)** | `Base (10 + Agilité modifier) + armor/boost + shield` |
| **Damage (Dégâts)** | `Weapon dice + Force modifier` (melee) |
| **Attributes range** | 1 (lowest) to 20 (highest) |
| **Advantages** | Replace disadvantages on affected rolls (re-roll, take best) |
| **Immunities** | Negate specific condition types |
| **Spell uses** | Based on Puissance (power) level and spell level (0-based) |
| **Healing** | `Health / 4` per minute |

### Attribute System

Five core attributes, each with a base value and computed modifier:

| Attribute | French | Purpose |
|-----------|--------|---------|
| **Intellect** | Intellect | Mental stat, spellcasting |
| **Force** | Force | Physical power, combat |
| **Agilité** | Agilité | Dexterity, reflexes, combat |
| **Volonté** | Volonté | Willpower, spellcasting |
| **Perception** | Perception | Awareness |

Derived statistics computed from attributes and equipment:

| Stat | Computed From |
|------|---------------|
| **Vitesse** | Based on Agilité |
| **Taille/Gabarit** | Set at creation |
| **Défense** | Base + armor/boost + shield bonuses |
| **Puissance** | Based on character progression |
| **Santé** | Force + level bonuses |
| **Vitesse de guérison** | Santé / 4 |
| **Dégâts** | Dynamic (gameplay state) |
| **Folie** | Dynamic (gameplay state) |
| **Corruption** | Dynamic (gameplay state) |

---

## Project Architecture

### Module Structure

```
src/app/demonlord/
├── demonlord.ts                  # Main component (host)
├── demonlord.html                # Main template
├── demonlord.scss                # Main styles
├── demonlord-data.ts             # Data entry point (re-exports default character)
├── demonlord-models.ts           # Core Character interface
├── afflictions.ts                # All affliction definitions (emoji, labels)
│
├── characters/
│   ├── character.registry.ts     # Registry of all characters
│   ├── 77.ts                     # Character "7 7" (Automate Magicienne Grand Brasseur)
│   └── duchesse.ts              # Character "Duchesse" (Vampire Roublarde)
│
├── components/
│   ├── _shared.scss              # Shared mixins (card-style), typography, lists
│   │
│   ├── character/                # Character info (name, description)
│   │   ├── character.ts
│   │   └── character.html
│   │
│   ├── characteristics/          # Pentagram-based attributes display
│   │   ├── characteristics.ts    # Main: pentagram rendering, KO state
│   │   ├── characteristics-models.ts  # CharacterData interface
│   │   ├── characteristics.html
│   │   ├── attribute-card/       # Individual attribute display
│   │   ├── defense/              # Defense breakdown (base/armor/shield)
│   │   ├── derived-attributes/   # Non-pentagram derived stats
│   │   ├── health/               # Health/damage management
│   │   └── characteristics.scss  # Pentagram container styles
│   │
│   ├── afflictions/              # Affliction toggles + immunities
│   │   ├── afflictions.ts
│   │   └── afflictions.html
│   │
│   ├── equipment/                # Equipment by category (weapon/armor/inventory)
│   │   ├── equipment.ts
│   │   ├── equipment-models.ts   # Equipment types (discriminated union)
│   │   └── equipment.html
│   │
│   ├── magic/                    # Spell management
│   │   ├── magic.ts              # Spell list + power
│   │   ├── magic-models.ts       # Spell, Tradition, SpellType, SourceBook
│   │   ├── magic.html
│   │   ├── spell-card/           # Individual spell card (collapsible)
│   │   └── references/
│   │       ├── traditions.ts     # All tradition definitions
│   │       └── max-uses.ts       # Power → spell uses lookup table
│   │
│   ├── master-brewer/            # Grand Brasseur potions
│   │   ├── master-brewer.ts
│   │   ├── master-brewer-models.ts
│   │   └── master-brewer.html
│   │
│   ├── money/                    # Currency (or/argent/cuivre/éclat)
│   │   ├── money.ts
│   │   ├── money-models.ts       # MoneyData (totalShards as single int)
│   │   └── money.html
│   │
│   ├── professions/              # Profession list (roleplay)
│   │   ├── professions.ts
│   │   ├── professions-models.ts
│   │   └── professions.html
│   │
│   ├── progression/              # Character progression (level, ancestry, class)
│   │   ├── progression.ts
│   │   ├── progression-models.ts
│   │   └── progression.html
│   │
│   └── talents/                  # Talent list (collapsible cards)
│       ├── talents.ts            # Groups by origin, sorts by level then name
│       ├── talents.html
│       ├── talents.scss
│       └── immunity-emoji.ts     # Immunity emoji mapping
│
├── services/
│   ├── character.service.ts      # Main service: CRUD, persistence, state management
│   ├── character-state.model.ts  # CharacterState (dynamic fields only)
│   └── character-storage.service.ts  # localStorage persistence
│
└── images/                       # Static images (pentagram demon head, etc.)
```

### Component Hierarchy

```
demonlord (host)
├── character                 # Name, description
├── progression               # Level, ancestry, class
├── professions               # Profession list
├── characteristics           # Pentagram SVG (core + derived stats)
├── afflictions               # Affliction toggles + immunities
├── talents                   # Talent cards (collapsible, grouped by origin)
├── magic                     # Spell list (conditional: only if spells exist)
├── master-brewer             # Potions (conditional: only if Grand Brasseur or potions exist)
├── money                     # Currency
└── equipment                 # Equipment by category
```

---

## Data Models

### Core Character Interface

```typescript
// demonlord-models.ts
export enum TalentOrigin {
  ASCENDANCE = 'Ascendance',
  APPRENTI = 'Apprenti',
  EXPERT = 'Expert',
  MAITRE = 'Maître',
}

export interface Talent {
  name: string;
  description: string;
  source: string;       // Source book name
  origin: TalentOrigin;
  level: number;        // Level at which talent is gained
}

export interface Character {
  id: string;
  name: string;
  nickname?: string;
  description: string;
  progression: Progression;
  professions: Profession[];
  attributes: CharacterData;
  immunities: string[];
  talents: Talent[];
  activeAfflictions: string[];
  magic: Magic;
  potions: Potion[];
  equipment: Equipment[];
  money: MoneyData;
  defense?: number;
}
```

### CharacterData (Attributes)

```typescript
// characteristics-models.ts
export interface CharacterData extends Record<string, number> {
  // Core stats (dice rolls)
  force: number;
  intellect: number;
  agility: number;
  willpower: number;
  perception: number;

  // Static values
  health: number;
  speed: number;
  size: number;
  spellpower: number;
  healingRate: number;
  defense: number;

  // Dynamic values
  damage: number;
  madness: number;
  corruption: number;
}
```

### Progression

```typescript
// progression-models.ts
export interface Progression {
  level: string;       // e.g., '5'
  ascendance: string;  // e.g., 'Automate', 'Vampire'
  apprentice: string;  // e.g., 'Magicienne', 'Roublarde'
  expert: string;      // e.g., 'Grand Brasseur'
  master: string;      // e.g., 'Technomancien'
}
```

### Equipment (Discriminated Union)

```typescript
// equipment-models.ts
export type EquipmentCategory = 'weapon' | 'armor' | 'inventory';

export interface BaseEquipment {
  name: string;
  category: EquipmentCategory;
  quantity: number;
}

export interface WeaponEquipment extends BaseEquipment {
  category: 'weapon';
  damage: string;           // e.g., "1d3", "1d6+1", "2d6"
  hands: 'one' | 'two' | 'weak';
  properties: string[];     // e.g., ["finesse", "allonge +1", "de jet"]
}

export interface ArmorEquipment extends BaseEquipment {
  category: 'armor';
  defenseBonus?: string;    // e.g., "Agi +2", "Defense + 2"
}

export interface InventoryEquipment extends BaseEquipment {
  category: 'inventory';
  description?: string;     // e.g., "pour enduire les armes"
}

export type Equipment = WeaponEquipment | ArmorEquipment | InventoryEquipment;
```

### Magic

```typescript
// magic-models.ts
export enum SourceBook {
  CORE = 'Livre de base',
  COMPANION = 'Compagnon',
  PHILOSOPHY = 'Philosophie Occulte',
  ARCANES = 'Arcanes du Seigneur Démon',
}

export type SpellMainAttributes = 'Intellect' | 'Volonté';

export enum SpellType {
  UTILITY = 'Utilitaire',
  ATTACK = 'Attaque',
}

export interface Tradition {
  name: string;
  mainAttributes: SpellMainAttributes;
  corrupted: boolean;
}

export interface Spell {
  name: string;
  level: number;            // 0-based
  tradition: Tradition;
  type: SpellType;
  currentUses: number;
  target?: string;
  duration?: string;
  areaOfEffect?: string;
  conditions?: string;
  effect: string;           // Main spell effect
  triggered?: string;       // Special effect when triggered
  sacrifice?: string;       // Effect when spell use is spent
  bonus20Plus?: string;     // Additional effect on 20+ on dice roll
  foundIn: SourceBook;
}

export interface Magic {
  spells: Spell[];
  power: number;            // Determines max spell uses
}
```

### Money

```typescript
// money-models.ts
export interface MoneyData {
  totalShards: number;      // Single integer: total number of shards
}
```

Currency conversion: `1 Or = 10 Argent`, `1 Argent = 10 Cuivre`, `1 Cuivre = 10 Éclat`. Display is auto-converted from the single integer.

### CharacterState (Dynamic, Persisted)

```typescript
// character-state.model.ts
export interface CharacterState {
  attributes: CharacterData;
  activeAfflictions: string[];
  magic: Magic;
  potions: Potion[];
  equipment: Equipment[];
  defense?: number;
  money: MoneyData;
}
```

### Afflictions

```typescript
// afflictions.ts
export interface AfflictionDef {
  key: string;
  emoji: string;
  label: string;
}
```

All afflictions (20): `a-terre`, `affaibli`, `assourdi`, `aveugle`, `charme`, `contraint`, `effraye`, `empoisonne`, `endormi`, `etourdi`, `fatigue`, `hebeté`, `immobilise`, `inconscient`, `malade`, `ralenti`, `saisi`, `sans-defense`, `surpris`.

---

## Component Details

### 1. `demonlord` (Host)

- **Selector**: `app-demonlord`
- **Responsibility**: Hosts all character sheet sections in a vertical layout
- **Inputs**: Character ID from route params
- **Features**: Reset character dynamic state, navigate back to home

### 2. `character`

- **Selector**: `app-character`
- **Input**: `character: Character | null`
- **Displays**: Character name, nickname, description
- **Pattern**: Simple read-only display

### 3. `progression`

- **Selector**: `app-progression`
- **Input**: `progression: Progression`
- **Displays**: Level, ancestry, class, specialization, master-level
- **Pattern**: Simple list display

### 4. `professions`

- **Selector**: `app-professions`
- **Input**: `professions: Profession[]`
- **Displays**: List of profession names
- **Pattern**: Simple list display

### 5. `characteristics`

- **Selector**: `app-characteristics`
- **Inputs**: `data: CharacterData`, `characterId: string`
- **Displays**: Pentagram SVG with all attributes as nodes
- **Features**:
  - 5 main vertices: Force, Intellect, Agilité, Volonté, Santé
  - 5 secondary nodes: Gabarit, Perception, Vitesse, Folie, Guérison
  - 3 special nodes: Défense, Corruption, Dégâts
  - KO state when `damage >= health` (red color for all circles)
  - Damage +/- buttons in center circle
- **Pattern**: SVG-based visualization with Angular bindings

### 6. `attribute-card`

- **Selector**: `app-attribute-card`
- **Input**: `attribute: Attribute`
- **Displays**: Attribute name, value, bonus
- **Pattern**: Small card with card-style mixin

### 7. `health`

- **Selector**: `app-health`
- **Inputs**: `health: HealthData`, `characterId: string`
- **Displays**: Max health, current damage, healing rate
- **Features**: Damage +/- dialogs
- **Pattern**: Card grid with interactive controls

### 8. `defense`

- **Selector**: `app-defense`
- **Input**: `defense: DefenseData`
- **Displays**: Base defense, with armor, with armor+shield
- **Pattern**: Card grid

### 9. `afflictions`

- **Selector**: `app-afflictions`
- **Inputs**: `immunities: string[]`, `activeKeys: Signal<string[]>`
- **Outputs**: `(toggled)` event
- **Displays**: Affliction toggle buttons + immunity tags
- **Pattern**: Tag-based interactive list

### 10. `talents`

- **Selector**: `app-talents`
- **Input**: `talents: Talent[]`
- **Features**:
  - Groups talents by `TalentOrigin` (Ascendance, Apprenti, Expert, Maître)
  - Sorts within each group by `level` then `name`
  - Collapsible cards with expand/collapse
- **Pattern**: Grouped collapsible cards

### 11. `magic`

- **Selector**: `app-magic`
- **Inputs**: `magic: Magic`, `characterId: string`
- **Features**: Spell list with reset uses button
- **Pattern**: List of spell cards

### 12. `spell-card`

- **Selector**: `app-spell-card`
- **Inputs**: `spell: Spell`, `power: number`
- **Outputs**: `(spend)` event
- **Features**:
  - Collapsible card with spell details
  - Uses display (circles based on max uses)
  - Spend use button
  - Shows: conditions, target, area, duration, effect, triggered, sacrifice, bonus20Plus
- **Pattern**: Detailed collapsible card

### 13. `master-brewer`

- **Selector**: `app-master-brewer`
- **Input**: `potions: Potion[]`
- **Displays**: Potion recipes with cost and effect
- **Pattern**: Simple list

### 14. `equipment`

- **Selector**: `app-equipment`
- **Inputs**: `character: Character`, `equipment: Equipment[]`, `characterId: string`
- **Features**:
  - Groups by category: Armes, Armures, Inventaire
  - Quantity +/- buttons for inventory items
  - Weapon badges: damage, hands, properties
  - Armor badge: defense bonus
- **Pattern**: Category-based list with interactive controls

### 15. `money`

- **Selector**: `app-money`
- **Input**: `money: MoneyData`
- **Outputs**: None (parent service handles persistence)
- **Features**: Currency display with +/- controls
- **Pattern**: Card grid with inline controls

### 16. `derived-attributes`

- **Selector**: `app-derived-attributes`
- **Input**: `attributes: DerivedAttribute[]`
- **Displays**: Non-pentagram derived stats
- **Pattern**: Attribute cards

---

## Services

### CharacterService

- **Provided In**: `'root'` (singleton)
- **Responsibilities**:
  - Manage character data (static + dynamic)
  - Provide characters as `WritableSignal<Character | null>`
  - Handle attribute updates (`updateAttribute`)
  - Handle affliction toggles (`updateActiveAfflictions`)
  - Handle spell uses (`spellUse`, `resetSpellUses`)
  - Handle money updates (`updateMoney`)
  - Handle equipment quantity changes (`updateEquipmentQuantity`)
  - Reset character state (`resetCharacter`)
  - Get character metadata (`getAllMetadata`)
  - Get first character ID (`getFirstCharacterId`)
- **Pattern**: Signal-based state management with deep clone for immutability

### CharacterStorageService

- **Provided In**: `'root'` (singleton)
- **Responsibilities**:
  - Load/save/clear character state to/from localStorage
  - Storage key prefix: `auspex_charState_`
- **Pattern**: Simple localStorage wrapper with error handling

---

## Coding Conventions

### TypeScript

- **Strict mode** enabled — no `any` types, use `unknown` when uncertain
- **Type inference** preferred where type is obvious
- **`input()` / `output()`** functions over decorators
- **`signal()` / `computed()`** for reactive state
- **`inject()`** for service injection (no constructors)
- **`ChangeDetectionStrategy.OnPush`** on all components
- **Standalone components** only (no NgModules)
- **No `@HostBinding` / `@HostListener`** — use `host` object in `@Component`

### Angular Patterns

- **OnPush**: Never mutate data in-place; always create new references
  - Objects: `{ ...obj, prop: newValue }`
  - Arrays: `[...arr]`
  - Signals: `signal.set(newValue)` (never mutate signal values in-place)
- **Native control flow**: `@if`, `@for`, `@switch` (not `*ngIf`, `*ngFor`, `*ngSwitch`)
- **No `ngClass`** — use `class` bindings
- **No `ngStyle`** — use `style` bindings
- **`track`** in `@for` loops
- **`async` pipe** for observables
- **External templates/styles** relative to TS file

### CSS / SCSS

- **`rem` units only** — never `px`
- **`@use`** for shared mixins (e.g., `@use '../_shared' as *;`)
- **`card-style` mixin** for card components
- **Color palette**:
  - Background: `#1a1a2e`, `#16213e`, `#0f0f1a`
  - Text: `#e0d6c8` (primary), `#c9b47a` (gold), `#8a7f70` (dim)
  - Borders: `rgba(201, 180, 122, 0.15)` (light), `rgba(160, 32, 32, 0.7)` (red/KO)
  - KO state: `#dc4c4c` (red), `rgba(160, 32, 32, 0.7)`
- **Typography**: `system-ui`, `-apple-system`, `'Segoe UI'`, `Roboto`, `Arial`, sans-serif
- **Letter spacing**: `0.02em` to `0.05em` for headings

### Accessibility

- **WCAG AA minimums** — focus management, color contrast, ARIA attributes
- **AXE checks** must pass
- **`aria-label`** on interactive elements
- **`aria-pressed`** on toggle buttons
- **`aria-expanded`** on collapsible cards
- **`role="list"`** on list containers
- **`role="button"`** on clickable spans
- **Focus visible outlines** on all interactive elements

### Component Structure

```typescript
@Component({
  selector: 'app-xxx',
  imports: [],
  templateUrl: './xxx.html',
  styleUrl: './xxx.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class XxxComponent {
  // inputs
  xxx = input.required<XxxData>();

  // outputs
  onAction = output<Action>();

  // signals
  private _computed = signal(defaultValue);
  readonly computed = this._computed;

  // computed
  protected readonly derived = computed(() => /* ... */);

  // methods
  protected handleAction(): void { /* ... */ }
}
```

---

## Character Sheet Structure

### Section Order

1. **Personnage** — Player name, character name, description
2. **Progression** — Level, ancestry, class, specialization, master-level
3. **Professions** — List of professions (roleplay only)
4. **Caractéristiques** — Pentagram-based attributes display
5. **États** — Afflictions + immunities
6. **Talents** — Abilities by origin (ancestry, class, etc.)
7. **Magie** — Spells by tradition (conditional: only if spells exist)
8. **Livre du Grand-Brasseur** — Potion recipes (conditional: only if Grand Brasseur or potions exist)
9. **Equipement** — Equipment by category
10. **Devises** — Currency

### Talent Grouping

Talents are grouped by `TalentOrigin` and sorted by `level` then `name` within each group:

```typescript
// talents.ts
protected readonly groups = computed<OriginGroup[]>(() => {
  const origins: Record<TalentOrigin, Talent[]> = {
    [TalentOrigin.ASCENDANCE]: [],
    [TalentOrigin.APPRENTI]: [],
    [TalentOrigin.EXPERT]: [],
    [TalentOrigin.MAITRE]: [],
  };

  for (const talent of this.talents()) {
    origins[talent.origin].push(talent);
  }

  return Object.entries(origins)
    .filter(([, talents]) => talents.length > 0)
    .map(([origin, talents]) => ({
      origin: origin as TalentOrigin,
      talents: [...talents].sort((a, b) => {
        if (a.level !== b.level) return a.level - b.level;
        return a.name.localeCompare(b.name, 'fr');
      }),
    }));
});
```

### Spell System

- Spells have a **tradition** (school) and a **level** (0-based integer)
- Spells can be **Hors tradition** (empty tradition name)
- Max uses based on **Puissance** (power level 0-10) and **spell level** (0-10)
- Uses tracked as `currentUses` (incremented during gameplay)
- Traditions have `mainAttributes` (`Intellect` or `Volonté`) and `corrupted` flag

#### Traditions (by main attribute)

**Intellect-based**: Arcanique, Combat, Divination, Enchantement, Illusion, Interdit (corrupted), Invocation, Malédiction (corrupted), Nécromancie (corrupted), Ombre, Protection, Runique, Technomancie, Télépathie, Téléportation, Temps

**Volonté-based**: Air, Altération, Destruction, Terre, Vie, Feu, Céleste, Chaos, Nature, Tempête, Primordiale, Chant, Théurgie, Transformation, Eau

### Money System

Currency as single integer (totalShards):

```
1 Or (co) = 10 Argent (ca)
1 Argent (ca) = 10 Cuivre (sc)
1 Cuivre (sc) = 10 Éclat (e)
```

Display auto-converts from the single integer.

---

## Adding a New Character

1. Create `characters/<id>.ts` exporting `characterData: Character`
2. Import in `characters/character.registry.ts` and add to `CHARACTERS` array
3. Register metadata in `CharacterService.metadata`
4. Define static data (equipment, spells, talents) with proper types

### Character Data Example

```typescript
import type { Character } from '../demonlord-models';
import { TalentOrigin, SourceBook } from '../demonlord-models';

export const characterData: Character = {
  id: '<id>',
  name: '<Name>',
  nickname: '<Nickname>',
  description: '<Description>',
  progression: {
    level: '<Level>',
    ascendance: '<Ancestry>',
    apprentice: '<Class>',
    expert: '<Specialization>',
    master: '<Master-Level>',
  },
  professions: [{ name: '<Profession>' }],
  attributes: {
    force: 0, intellect: 0, agility: 0, willpower: 0, perception: 0,
    health: 0, speed: 0, size: 0, spellpower: 0, healingRate: 0, defense: 0,
    damage: 0, madness: 0, corruption: 0,
  },
  immunities: ['<condition>'],
  activeAfflictions: [],
  talents: [
    {
      name: '<Talent Name>',
      description: '<Full text from sourcebook>',
      source: SourceBook.CORE,
      origin: TalentOrigin.ASCENDANCE,
      level: 0,
    },
  ],
  magic: {
    power: 0,
    spells: [
      {
        name: '<Spell Name>',
        level: 0,
        tradition: <Tradition>,
        type: SpellType.UTILITY,
        currentUses: 0,
        effect: '<Full text from sourcebook>',
        foundIn: SourceBook.CORE,
      },
    ],
  },
  potions: [
    { name: '<Potion Name>', cost: '<Cost>', effect: '<Effect>' },
  ],
  equipment: [
    {
      name: '<Item Name>',
      category: 'weapon' | 'armor' | 'inventory',
      quantity: 1,
      // ... type-specific fields
    },
  ],
  money: { totalShards: 0 },
  defense: 0,
};
```

---

## Reference Books (Sourcebooks)

| # | Book | File | Content |
|---|------|------|---------|
| 1 | L'Ombre du Seigneur Démon (Livre de base) | `livre-de-base.pdf` | Core rules, character creation, combat, magic, bestiary |
| 2 | Le Compagnon du Seigneur Démon | `compagnon.pdf` | Advanced rules, new classes, spells |
| 3 | Philosophie Occulte | `philosophie.pdf` | Religions, spells, magic traditions, rituals |
| 4 | Les Secrets du Seigneur Démon | `secrets.pdf` | Hell, dead realms, new ancestries, pacts |
| 5 | Arcanes du Seigneur Démon | `arcanes.pdf` | Advanced spells, magic traditions |
| 6 | L'Atlas t1: L'Empire du Rûl | `atlas-1.pdf` | Empire provinces, regions, history |
| 7 | L'Atlas t2: Les Royaumes Indépendants | `atlas-2.pdf` | Independent kingdoms |
| 8 | L'Atlas t3: Franc-Port | `atlas-3.pdf` | Franc-Port, known world |
| 9 | Contes des Îles Pirates | `contes.pdf` | Campaign, rules for Franc-Port |
| 10 | Héritage du Seigneur Démon | `heritage.pdf` | Advanced ancestries, rules |
| 11 | Victimes du Seigneur Démon | `victimes.pdf` | Creatures, monsters |

---

## Quality Gate

After any code change:

1. `npx tsc --noEmit` — TypeScript type check
2. `npx ng build --configuration development --dangerouslyDisableSandbox` — Angular compilation

Both must pass with zero errors.

---

## Pentagram Layout

The characteristics component renders a pentagram SVG with:

- **5 main vertices** (R=40): Force, Intellect, Agilité, Volonté, Santé
- **5 secondary nodes** (R=25): Gabarit, Perception, Vitesse, Folie, Guérison
- **3 special nodes** (R=20): Défense, Corruption, Dégâts (center)
- **Z-index layers**: Decorative elements (back) → Stat circles → Labels (front)
- **KO state**: When `damage >= health`, all circles turn red (`#dc4c4c`)

### Vertex Mapping

| Vertex | Secondary |
|--------|-----------|
| Force | Gabarit |
| Intellect | Perception |
| Agilité | Vitesse |
| Volonté | Folie |
| Santé | Guérison |

---

## Copyright Summary

- **PDFs stay local** — never committed to git (in `.gitignore`)
- **Mechanical rules** (formulas, tables) are not copyrightable — safe to index
- **Names of traditions, ancestries, classes, spells, talents** are factual references — safe to list
- **Full spell/talent descriptions** may only be in character sheet files, limited to what each character uses
- **Never copy** narrative text, lore, flavor text, or illustrations
