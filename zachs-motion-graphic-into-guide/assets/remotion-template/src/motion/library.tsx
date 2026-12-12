import {CARDS} from './cards';
import {makeCardScene} from './engine';
import type {SceneComp} from './types';

export type {SceneComp} from './types';
export {CARDS} from './cards';

export const LIBRARY_TYPES: Record<string, SceneComp> = Object.fromEntries(CARDS.map((card) => [card.type, makeCardScene(card)]));
