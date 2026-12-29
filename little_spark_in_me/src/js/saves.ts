import { LvlState } from '../objects/LvlConfig';
import { LVLS } from '../scenes/lvls';

const STORAGE_KEY = 'little-spark-saves';
export const SLOTS_COUNT = 3;

// state is everything the levels pass between scenes, so a loaded game goes on exactly like the saved one
export type Save = { level: number, state: LvlState, savedAt: string }; // savedAt: ISO date
type Slots = (Save | null)[];

const isSave = (save: any): save is Save =>
    Number.isInteger(save?.level) && save.level >= 1 && save.level <= LVLS.length
    && typeof save.state?.usedSpark === 'boolean'
    && Number.isInteger(save.state.sparkCount)
    && !isNaN(Date.parse(save.savedAt));

// Always SLOTS_COUNT elements, missing or damaged saves are empty slots
export const getSlots = (): Slots => {
    let slots: any;

    try {
        slots = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')?.slots;
    } catch {
        // localStorage is blocked or the content is not a JSON
    }

    return Array.from({ length: SLOTS_COUNT }, (_, i) => isSave(slots?.[i]) ? slots[i] : null);
}

export const hasSaves = () => getSlots().some(slot => slot !== null);

// Returns false when the browser refused to store the save
export const saveToSlot = (index: number, level: number, state: LvlState): boolean => {
    const slots = getSlots();
    slots[index] = { level, state, savedAt: new Date().toISOString() };

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ slots }));
        return true
    } catch {
        return false
    }
}
