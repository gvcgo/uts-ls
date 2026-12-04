import Cloneable from '../../../java/lang/Cloneable';
import ULocale from '../../../android/icu/util/ULocale';
import Serializable from '../../../java/io/Serializable';
import PluralRules from '../../../android/icu/text/PluralRules';
import Locale from '../../../java/util/Locale';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class CurrencyPluralInfo implements Cloneable, Serializable {
    public static class: Class<CurrencyPluralInfo>;
    public constructor();
    public constructor(param0: Locale);
    public constructor(param0: ULocale);
    public equals(param0: Object): boolean;
    public setLocale(param0: ULocale): void;
    public getLocale(): ULocale;
    public getPluralRules(): PluralRules;
    public setPluralRules(param0: string): void;
    public clone(): Object;
    public getCurrencyPluralPattern(param0: string): string;
    public setCurrencyPluralPattern(param0: string, param1: string): void;
    public hashCode(): number;
    public static getInstance(param0: Locale): CurrencyPluralInfo;
    public static getInstance(param0: ULocale): CurrencyPluralInfo;
    public static getInstance(): CurrencyPluralInfo;
}
