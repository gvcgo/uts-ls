import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Parcel from '../../android/os/Parcel';
import ULocale from '../../android/icu/util/ULocale';
import Locale from '../../java/util/Locale';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class LocaleList implements Parcelable {
    public static class: Class<LocaleList>;
    public static CREATOR: Creator<any>;
    public constructor(param0: Locale[]);
    public toLanguageTags(): string;
    public toString(): string;
    public equals(param0: Object): boolean;
    public isEmpty(): boolean;
    public get(param0: number): Locale;
    public indexOf(param0: Locale): number;
    public describeContents(): number;
    public size(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getFirstMatch(param0: string[]): Locale;
    public hashCode(): number;
    public static isPseudoLocale(param0: ULocale): boolean;
    public static getAdjustedDefault(): LocaleList;
    public static getEmptyLocaleList(): LocaleList;
    public static setDefault(param0: LocaleList): void;
    public static getDefault(): LocaleList;
    public static forLanguageTags(param0: string): LocaleList;
}
