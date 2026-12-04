import Locale from '../../../java/util/Locale';
import Collection from '../../../java/util/Collection';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class LocaleListHelper {
    public static class: Class<LocaleListHelper>;
    public constructor(param0: Locale, param1: LocaleListHelper);
    public constructor(param0: Locale[]);
    public toLanguageTags(): string;
    public toString(): string;
    public getFirstMatchIndexWithEnglishSupported(param0: Collection<any>): number;
    public getFirstMatchIndex(param0: string[]): number;
    public getFirstMatchWithEnglishSupported(param0: string[]): Locale;
    public getFirstMatch(param0: string[]): Locale;
    public hashCode(): number;
    public equals(param0: Object): boolean;
    public isEmpty(): boolean;
    public get(param0: number): Locale;
    public getFirstMatchIndexWithEnglishSupported(param0: string[]): number;
    public indexOf(param0: Locale): number;
    public size(): number;
    public static getDefault(): LocaleListHelper;
    public static setDefault(param0: LocaleListHelper): void;
    public static setDefault(param0: LocaleListHelper, param1: number): void;
    public static isPseudoLocalesOnly(param0: string[]): boolean;
    public static getAdjustedDefault(): LocaleListHelper;
    public static getEmptyLocaleList(): LocaleListHelper;
    public static forLanguageTags(param0: string): LocaleListHelper;
}
