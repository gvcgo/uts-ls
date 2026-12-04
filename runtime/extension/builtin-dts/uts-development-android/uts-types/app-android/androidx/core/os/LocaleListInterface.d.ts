import Locale from '../../../java/util/Locale';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface LocaleListInterface {
    setLocaleList(param0: Locale[]): void;
    toLanguageTags(): string;
    toString(): string;
    equals(param0: Object): boolean;
    size(): number;
    isEmpty(): boolean;
    get(param0: number): Locale;
    getLocaleList(): Object;
    indexOf(param0: Locale): number;
    getFirstMatch(param0: string[]): Locale;
    hashCode(): number;
}
