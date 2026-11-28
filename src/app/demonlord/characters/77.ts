import type { Character } from '../demonlord-models';
import { TalentOrigin } from '../demonlord-models';
import { SourceBook, SpellType } from '../components/magic/magic-models';
import {
  Alchimie,
  Aucune,
  Divination,
  Enchantement,
  Illusion,
} from '../components/magic/references/traditions';
import type {
  Equipment,
  WeaponEquipment,
  ArmorEquipment,
  InventoryEquipment,
} from '../components/equipment/equipment-models';

const weapons: WeaponEquipment[] = [
  {
    name: 'Hache de bataille',
    category: 'weapon',
    quantity: 1,
    damage: '1d6+2',
    hands: 'one',
    properties: [],
  },
];

const armors: ArmorEquipment[] = [
  {
    name: 'Grand Bouclier',
    category: 'armor',
    quantity: 1,
    defenseBonus: '+2',
  },
];

const inventory: InventoryEquipment[] = [
  {
    name: 'Amplificateur de force',
    category: 'inventory',
    quantity: 1,
    description: '+1 avantage aux tests de Force, +1 dégâts au corps à corps',
  },
  {
    name: 'Stabilisateur gyroscopique',
    category: 'inventory',
    quantity: 1,
    description: "+1 avantage aux tests d'Agilité, +1 Défense",
  },
  {
    name: 'Module de sens supérieur',
    category: 'inventory',
    quantity: 1,
    description: '+2 Perception',
  },
  {
    name: "Trousse d'Alchimiste",
    category: 'inventory',
    quantity: 1,
  },
  {
    name: "Insigne du Duc de la butée du bouclier",
    category: 'inventory',
    quantity: 1,
    description: "Agit avec l'autorité du Duc",
  },
];

export const characterData: Character = {
  id: '77',
  name: '7 7',
  nickname: 'La Tavernière',
  description:
    '7 7 est une femme humaine de taille moyenne et de corpulence un peu forte. Cheveux roux mi longs, yeux verts',
  progression: {
    level: '5',
    ascendance: 'Automate',
    apprentice: 'Magicienne',
    expert: 'Grand Brasseur',
    master: '-',
  },
  professions: [{ name: 'Sciences (académique)' }, { name: 'Alchimiste' }],
  attributes: {
    force: 11, intellect: 13, agility: 8, willpower: 9, perception: 15,
    health: 23, speed: 8, size: 1, spellpower: 3, healingRate: 5, defense: 14,
    damage: 0, madness: 0, corruption: 0,
  },
  immunities: [
    'maladies',
    'poison',
    'endormi',
    'fatigué',
    'malade',
    'empoisonné',
  ],
  activeAfflictions: [],
  talents: [
    { name: 'Clef', description: 'Vous avez une clef quelque part sur votre corps que vous ne pouvez atteindre. Cette clef détermine si vous êtes une créature ou un objet. Si la clef tourne, vous êtes une créature et vous utilisez vos statistiques normales. Si la clef ne tourne pas, vous êtes un objet et vous utilisez les statistiques indiquées dans la description suivante au lieu de celles de votre créature. Votre clef cesse de tourner quand vous êtes neutralisé ou à la fin d\'un round où vous obtenez 0 ou moins à un jet d\'attaque ou à un test.', source: SourceBook.CORE, origin: TalentOrigin.ASCENDANCE, level: 0, originLabel: 'Automate' },
    { name: 'Corps mécanique', description: 'Vous ne mangez pas, ne buvez pas et ne respirez pas. Vous ne vieillissez pas et vous ne pouvez pas être fatigué, endormi, malade ou empoisonné.', source: SourceBook.CORE, origin: TalentOrigin.ASCENDANCE, level: 0, originLabel: 'Automate' },
    { name: 'Pousser les engrenages', description: 'Vous pouvez effectuer une action supplémentaire au cours de votre tour. À la fin de votre tour, lancez 1d6. Si vous obtenez un résultat impair, vous devenez un objet à la fin de votre tour.', source: SourceBook.CORE, origin: TalentOrigin.ASCENDANCE, level: 4, originLabel: 'Automate' },
    { name: 'Tour de magie', description: 'À chaque fois que vous découvrez une tradition, vous apprenez un sort supplémentaire de rang 0 de cette tradition.', source: SourceBook.CORE, origin: TalentOrigin.APPRENTI, level: 1, originLabel: 'Magicienne' },
    { name: 'Perception de la magie', description: 'Vous savez s\'il y a des effets magiques actifs dans la zone et d\'où ils proviennent.', source: SourceBook.CORE, origin: TalentOrigin.APPRENTI, level: 1, originLabel: 'Magicienne' },
    { name: 'Récupération de sorts', description: 'Vous pouvez effectuer une action pour soigner un nombre de dégâts égal à votre vitesse de guérison et regagner une utilisation déjà dépensée d\'un sort que vous avez appris. Une fois que vous avez utilisé ce talent, vous ne pouvez plus le faire tant que vous ne vous êtes pas reposé.', source: SourceBook.CORE, origin: TalentOrigin.APPRENTI, level: 2, originLabel: 'Magicienne' },
    { name: 'Contresort', description: 'Quand une créature que vous pouvez voir vous attaque avec un sort, vous pouvez utiliser une action déclenchée pour le contrer. La créature qui déclenche cet effet effectue son jet d\'attaque avec 1 désavantage et vous effectuez le test pour résister avec 1 avantage.', source: SourceBook.CORE, origin: TalentOrigin.APPRENTI, level: 5, originLabel: 'Magicienne' },
    { name: 'Livre du Grand-Brasseur', description: 'Vous avez un livre rempli de recettes et de connaissances alchimiques. Choisissez trois potions issues de l\'Ombre du seigneur démon, du Compagnon du seigneur démon ou des potions du grand-brasseur décrites plus loin. Vous connaissez leur recette et vous pouvez les utiliser pour les créer, que ce soit en les fabriquant ou en lançant le sort concoction de potion de la tradition de l\'Alchimie. Si vous perdez votre livre, vous pouvez le recréer en 48 heures à l\'aide de matériaux exotiques d\'une valeur de 5 co.', source: SourceBook.PHILOSOPHY, origin: TalentOrigin.EXPERT, level: 3, originLabel: 'Grand Brasseur' },
    { name: 'Se référer à la recette', description: 'Si vous pouvez vous référer à votre livre de grand-brasseur pendant que vous fabriquez une potion ou que vous lancez le sort concoction de potion, vous préparez la potion en deux fois moins de temps qu\'indiqué. En outre, vous ne devez dépenser qu\'un tiers du coût de la potion en matières premières.', source: SourceBook.PHILOSOPHY, origin: TalentOrigin.EXPERT, level: 3, originLabel: 'Grand Brasseur' },
  ],
  magic: {
    power: 3,
    spells: [
      {
        name: 'Perception de la magie',
        level: 0,
        tradition: Aucune,
        type: SpellType.UTILITY,
        currentUses: 0,
        areaOfEffect:
          'Une sphère de 5 m de rayon centrée sur un point de votre espace.',
        effect:
          'Vous savez s\'il y a des effets magiques actifs dans la zone et d\'où ils proviennent.',
        foundIn: SourceBook.CORE,
      },
      {
        name: 'Identification de substance',
        level: 0,
        tradition: Alchimie,
        type: SpellType.UTILITY,
        currentUses: 0,
        target: 'Une substance que vous pouvez voir à portée courte.',
        effect: `
          Vous découvrez le nom de la cible et ce qu'elle fait.
          Si la cible est une potion vous découvrez aussi la formule pour la préparer avec le sort <em>concoction de potion</em>
        `,
        foundIn: SourceBook.COMPANION,
      },
      {
        name: 'Globe acide',
        level: 0,
        tradition: Alchimie,
        type: SpellType.ATTACK,
        currentUses: 0,
        target: 'Une créature ou un objet à portée courte',
        effect: `
          Un globe luisant de matière corrosive apparaît dans votre main et vous le lancez sur une cible.
          Effectuez un jet d\'attaque d\'Intellect contre son Agilité.
          En cas de succès, elle subit 1d6 +2 dégâts.
        `,
        bonus20Plus: 'La cible subit 1d6 dégâts supplémentaires.',
        foundIn: SourceBook.COMPANION,
      },
      {
        name: 'Concoction de potion',
        level: 1,
        tradition: Alchimie,
        type: SpellType.UTILITY,
        currentUses: 0,
        conditions:
          'Vous devez avoir une trousse d\'alchimiste, un petit récipient vide et des ingrédients spéciaux d\'une valeur égale à la moitié du prix de la potion.',
        effect: `
          Choisissez une potion que vous avez précédemment identifiée avec une utilisation du sort <em>identification de substance</em> puis concentrez‐vous pendant 1 heure en travaillant avec votre trousse d\'alchimiste.
          Une fois ce délai écoulé, vous remplissez le récipient avec une dose de la potion choisie.',
        `,
        foundIn: SourceBook.COMPANION,
      },
      {
        name: "Nappe d'huile",
        level: 2,
        tradition: Alchimie,
        type: SpellType.ATTACK,
        currentUses: 0,
        areaOfEffect:
          'Cercle d\'un rayon de 5 m centré sur un point\n' +
          'du sol à portée courte',
        duration: '10 min',
        effect: `
         <p>Une pluie d'huile s'abat sur toute la zone.
         Elle est extrêmement glissante et la transforme en terrain difficile.
         Une fois par round, lorsqu'une créature se déplace sur une surface de cette zone autrement qu'en rampant ou tente de s'y mettre debout,
         elle doit réussir un test d'Agilité avec 1 désavantage ou tomber à terre.
         Toute créature qui tente de ramasser un objet dans l'huile doit réussir un test d'Agilité avec 1 désavantage.
         En cas d'échec, l'objet lui échappe et atterrit à 1d3 m dans une direction aléatoire.</p>
         <p>L'huile est inflammable.
         Si un objet de la zone subit des dégâts de feu, la zone entière s'enflamme et brûle pendant 1d6 min, remplissant l'air d'une fumée âcre.
         La fumée obscurcit fortement la zone, et toute créature qui respire et se trouve là doit réussir un test de Force ou subir 1d6 dégâts.
         De plus, à la fin de chaque round, le feu inflige 1d6 dégâts à tout ce qui se trouve dans sa zone d'effet.
         Une fois le feu éteint, l'huile disparaît.</p>
        `,
        foundIn: SourceBook.PHILOSOPHY,
      },
      {
        name: 'Présence',
        level: 0,
        tradition: Enchantement,
        type: SpellType.UTILITY,
        currentUses: 0,
        duration: '1 min',
        effect:
          'Pendant la durée du sort, les créatures habituellement attirées par des membres de votre espèce effectuent leurs jets d\'attaque contre vous avec 1 désavantage.',
        foundIn: SourceBook.CORE,
      },
      {
        name: 'Propos convainquants',
        level: 0,
        tradition: Enchantement,
        type: SpellType.ATTACK,
        currentUses: 0,
        target: 'Une créature à portée courte qui vous voit et vous entend',
        effect:
          'Effectuez un jet d\'attaque d\'Intellect contre la Volonté de la cible. Sur un succès, la cible est charmée pendant 1 round.',
        triggered:
          'À votre tour, vous pouvez utiliser une action déclenchée pour lancer ce sort.',
        bonus20Plus: 'La cible est à la place charmée pendant 1d6 heures ou jusqu\'à ce qu\'elle subisse des dégâts.',
        foundIn: SourceBook.PHILOSOPHY,
      },
      {
        name: 'Charme',
        level: 1,
        tradition: Enchantement,
        type: SpellType.ATTACK,
        currentUses: 0,
        target: 'Une créature à portée courte qui peut vous voir',
        effect: `
          Effectuez un jet d\'attaque d\'Intellect contre la Volonté de la cible.
          Si vous, ou un membre de votre groupe avez attaqué la cible depuis la dernière fois que vous vous êtes reposé, vous effectuez le jet d\'attaque avec 1 désavantage.
          Sur un succès, elle est charmée pendant 1 h ou jusqu\'à ce qu\'elle subisse des dégâts.
        `,
        bonus20Plus:
          'La cible est à la place charmée pendant 1d6 heures ou jusqu\'à ce qu\'elle subisse des dégâts.',
        foundIn: SourceBook.CORE,
      },
      {
        name: 'Éveiller la passion',
        level: 2,
        tradition: Enchantement,
        type: SpellType.UTILITY,
        currentUses: 0,
        target: 'Jusqu\'à trois créatures à portée courte',
        duration: 'Concentration, jusqu\'à 1 min ; voir l\'effet',
        effect: `
          Chaque cible devient passionnée pour la durée du sort.
          Jusqu\'à la fin de l\'effet, la cible effectue ses jets d\'attaque et ses tests avec 2 avantages.
          Lorsqu\'une cible obtient un échec sur un jet d\'attaque ou un test, elle peut transformer cet échec en succès, mais le sort prend alors fin immédiatement pour toutes les cibles affectées par le sort.
        `,
        foundIn: SourceBook.PHILOSOPHY,
      },

      {
        name: 'Epiphanie',
        level: 0,
        tradition: Divination,
        type: SpellType.UTILITY,
        currentUses: 0,
        effect: '',
        triggered: `
          Vous pouvez utiliser une action déclenchée pour lancer ce sort quand vous effectuez un test ou un jet d\'attaque.
          Vous lancez le d20 deux fois et vous choisissez le meilleur résultat.
        `,
        foundIn: SourceBook.CORE,
      },
      {
        name: 'Indiscrétion',
        level: 0,
        tradition: Divination,
        type: SpellType.UTILITY,
        currentUses: 0,
        duration: 'Concentration, jusqu\'à 1 min',
        effect: `
          Choisissez un point dans un espace que vous pouvez voir à portée longue.
          Pendant la durée du sort, vous pouvez entendre comme si vous vous trouviez à l\'emplacement du point choisi.
        `,
        foundIn: SourceBook.CORE,
      },

      {
        name: 'Clameur',
        level: 0,
        tradition: Illusion,
        type: SpellType.UTILITY,
        currentUses: 0,
        target: 'Un point dans un espace situé jusqu\'à portée moyenne',
        duration: '1 min',
        effect: `
          Un son de votre choix est émis à partir du point ciblé.
          Il peut s\'agir d\'un bruit ou d\'une voix qui s\'exprime dans une langue que vous connaissez et son volume peut être aussi doux qu\'un murmure ou aussi bruyant qu\'un coup de tonnerre.
          Pendant la durée du sort, vous pouvez modifier le son pour simuler des effets comme des épées qui s\'entrechoquent, une conversation ou des bruits de pas qui approchent ou s\'éloignent.
        `,
        foundIn: SourceBook.CORE,
      },
      {
        name: 'Dissimuler un objet',
        level: 0,
        tradition: Illusion,
        type: SpellType.UTILITY,
        currentUses: 0,
        target: 'Un objet de Gabarit 1/2 ou inférieur à portée courte',
        duration: '1 min',
        effect: `
        Vous faites en sorte que l\'objet soit caché pour la durée du sort.
        Lorsqu\'une créature devrait prendre conscience de la cible par l\'intermédiaire de l\'un de ses sens,
        par exemple en la touchant ou en la voyant, elle doit faire un test de Perception avec 1 désavantage.
        Sur un succès, elle perçoit l\'objet normalement.
        Sur un échec, elle ne peut plus le percevoir jusqu\'à la fin du sort.
        `,
        sacrifice: `
        Lorsqu\'une créature dans votre champ de vision vous attaque,
        vous pouvez utiliser une action déclenchée et dépenser une utilisation de ce sort pour imposer 1 désavantage au jet d\'attaque déclencheur.
        `,
        foundIn: SourceBook.PHILOSOPHY,
      },
      {
        name: 'Fantasme',
        level: 3,
        tradition: Illusion,
        type: SpellType.UTILITY,
        currentUses: 0,
        areaOfEffect:
          'Un cube de 4 m de côté ayant pour origine un point que vous pouvez voir jusqu\'à portée longue.',
        duration: '1 h ; voir l\'effet',
        effect: `
        <p>Une illusion d'une créature, d'un objet ou d'une force
qui semble en tous points réelle apparaît dans la zone.
Si vous ne pouvez la voir à la fin du round, l'effet cesse
immédiatement.</p>
<p>Si vous créez l'illusion d'une force dangereuse, comme du
feu ou de l'eau bouillante, une créature se déplaçant dans cet
espace doit réussir un test de Perception ou subir 3d6 dégâts.</p>
<p>Si vous créez l'illusion d'une créature, elle se déplace et se
comporte de manière réaliste et utilise votre valeur d'Intellect pour ses caractéristiques, sa Défense et sa Santé. Elle
ignore toutes les afflictions et disparaît quand elle est neutralisée, ce qui met un terme à l'effet. Pendant la durée du
sort, vous pouvez utiliser une action pour déplacer l'illusion
jusqu\'à 10 m et attaquer une créature à 1 m d'elle qui peut la
voir et qui pense qu'elle est réelle. Effectuez un jet d'attaque
d'Intellect contre sa Volonté. Sur un succès, la cible croit
qu'elle a été blessée, brûlée ou affectée d'une autre manière
par l'illusion et subit 4d6 dégâts.</p>
        `,
        bonus20Plus: '',
        foundIn: SourceBook.CORE,
      },
    ],
  },
  potions: [
    {
      name: 'Cocktail de Caecras',
      cost: 'rayon de 5m',
      effect: '2d6 dégâts + feu agi + 1 désavantage pour ½ dégâts',
    },
    {
      name: 'Potion de Puissance',
      cost: '5ca',
      effect: 'Force +1 pendant 3d6 minutes',
    },
    {
      name: 'Potion de Sagacité',
      cost: '5ca',
      effect: 'Intellect +1 pendant 3d6 minutes',
    },
    {
      name: 'Potion de soin',
      cost: '2ca',
      effect: 'soin = vitesse de guerison',
    },
    {
      name: 'Potion de Croissance',
      cost: '5ca',
      effect: 'Gabarit -> 2 ou +1, +2d6 santé +1d6 dégâts pendant 1d6 minutes',
    },
    { name: 'Potion de Vision', cost: '5ca', effect: '' },
    { name: 'Potion Anti toxine', cost: '5ca', effect: '' },
  ],
  money: { totalShards: 28034 },
  defense: 14,
  equipment: [...weapons, ...armors, ...inventory],
};
