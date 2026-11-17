export const colors = {
  black: '#212121',
  white: '#FFFFFF',
  third: '#F5DB13',
  danger: '#D93E30',
  gray1: '#F6F7F9',
  gray2: '#E7E7E9',
  gray3: '#4F4F4F',
  gray4: '#333333',
} as const;

export enum ColorType {
  bug = '#70A83B',
  dark = '#A1A1A1',
  dragon = '#F76545',
  electric = '#F7C545',
  fairy = '#A974BC',
  fighting = '#F76545',
  fire = '#F76545',
  flying = '#76AADB',
  ghost = '#A974BC',
  grass = '#70A83B',
  ground = '#9B897B',
  ice = '#A2CFF0',
  normal = '#76AADB',
  poison = '#A974BC',
  psychic = '#A974BC',
  rock = '#A1A1A1',
  steel = '#A1A1A1',
  water = '#A2CFF0',
}

export type ColorTypeKey = keyof typeof ColorType;

export const colorTypes = Object.keys(ColorType).sort();
