export type EggSize = 'small' | 'medium' | 'large' | 'jumbo';
export type StartingTemp = 'fridge' | 'room';
export type Doneness = 'soft' | 'medium' | 'hard';

export interface Stage {
  id: string;
  name: string;
  description: string;
  durationSeconds: number;
  isDynamic: boolean; // Time calculated based on egg params
  order: number;
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  stages: Stage[];
  eggSize: EggSize;
  startingTemp: StartingTemp;
  doneness: Doneness;
  isBuiltIn: boolean;
  isCustom: boolean;
  createdBy?: string;
  createdAt: string;
  updatedAt: string;
}
