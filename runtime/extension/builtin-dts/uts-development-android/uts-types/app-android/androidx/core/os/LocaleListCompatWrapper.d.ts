import Collection from '../../../java/util/Collection';
import Locale from '../../../java/util/Locale';
import Object from '../../../java/lang/Object';
import StringBuilder from '../../../java/lang/StringBuilder';
import Class from '../../../java/lang/Class';
import LocaleListInterface from '../../../androidx/core/os/LocaleListInterface';
export default class LocaleListCompatWrapper implements LocaleListInterface {
    public static class: Class<LocaleListCompatWrapper>;
    public constructor(param0: Locale[]);
    public toLanguageTags(): string;
    public toString(): string;
    public equals(param0: Object): boolean;
    public isEmpty(): boolean;
    public get(param0: number): Locale;
    public getLocaleList(): Object;
    public indexOf(param0: Locale): number;
    public size(): number;
    public getFirstMatch(param0: string[]): Locale;
    public hashCode(): number;
    public static toLanguageTag(param0: StringBuilder, param1: Locale): void;
}
