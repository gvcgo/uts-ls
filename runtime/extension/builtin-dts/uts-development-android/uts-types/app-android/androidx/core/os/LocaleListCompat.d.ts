import LocaleList from '../../../android/os/LocaleList';
import Locale from '../../../java/util/Locale';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import LocaleListInterface from '../../../androidx/core/os/LocaleListInterface';
export default class LocaleListCompat {
    public static class: Class<LocaleListCompat>;
    public static IMPL: LocaleListInterface;
    public toLanguageTags(): string;
    public toString(): string;
    public unwrap(): Object;
    public getFirstMatch(param0: string[]): Locale;
    public hashCode(): number;
    public equals(param0: Object): boolean;
    public isEmpty(): boolean;
    public get(param0: number): Locale;
    public indexOf(param0: Locale): number;
    public size(): number;
    public static forLanguageTags(param0: string): LocaleListCompat;
    public static wrap(param0: Object): LocaleListCompat;
    public static create(param0: Locale[]): LocaleListCompat;
    public static wrap(param0: LocaleList): LocaleListCompat;
    public static getAdjustedDefault(): LocaleListCompat;
    public static forLanguageTagCompat(param0: string): Locale;
    public static getEmptyLocaleList(): LocaleListCompat;
    public static getDefault(): LocaleListCompat;
}
