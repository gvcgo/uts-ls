import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Comparator from '../../../../java/util/Comparator';
import ULocale from '../../../../android/icu/util/ULocale';
export default class UiListItem {
    public static class: Class<UiListItem>;
    public modified: ULocale;
    public nameInDisplayLocale: string;
    public minimized: ULocale;
    public nameInSelf: string;
    public constructor(param0: ULocale, param1: ULocale, param2: string, param3: string);
    public toString(): string;
    public equals(param0: Object): boolean;
    public hashCode(): number;
    public static getComparator(param0: Comparator<any>, param1: boolean): Comparator<any>;
}
