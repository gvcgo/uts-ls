import Locale from '../../../java/util/Locale';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import LocaleListInterface from '../../../androidx/core/os/LocaleListInterface';
import LocaleList from '../../../android/os/LocaleList';
export default class LocaleListPlatformWrapper implements LocaleListInterface {
    public static class: Class<LocaleListPlatformWrapper>;
    public constructor(param0: LocaleList);
    public toLanguageTags(): string;
    public toString(): string;
    public equals(param0: Object): boolean;
    public size(): number;
    public isEmpty(): boolean;
    public get(param0: number): Locale;
    public getLocaleList(): Object;
    public indexOf(param0: Locale): number;
    public getFirstMatch(param0: string[]): Locale;
    public hashCode(): number;
}
