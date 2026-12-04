import Locale from '../../../java/util/Locale';
import Class from '../../../java/lang/Class';
import ULocale from '../../../android/icu/util/ULocale';
export default class NumberingSystem {
    public static class: Class<NumberingSystem>;
    public static LATIN: NumberingSystem;
    public constructor();
    public getDescription(): string;
    public getName(): string;
    public isAlgorithmic(): boolean;
    public getRadix(): number;
    public static getInstance(): NumberingSystem;
    public static getAvailableNames(): string[];
    public static getInstance(param0: number, param1: boolean, param2: string): NumberingSystem;
    public static getInstance(param0: Locale): NumberingSystem;
    public static getInstanceByName(param0: string): NumberingSystem;
    public static getInstance(param0: ULocale): NumberingSystem;
    public static isValidDigitString(param0: string): boolean;
}
