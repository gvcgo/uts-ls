import Locale from '../../../java/util/Locale';
import Collection from '../../../java/util/Collection';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ULocale from '../../../android/icu/util/ULocale';
export default class ListFormatter {
    public static class: Class<ListFormatter>;
    public constructor();
    public format(param0: Object[]): string;
    public format(param0: Collection<any>): string;
    public getPatternForNumItems(param0: number): string;
    public static getInstance(param0: Locale): ListFormatter;
    public static getInstance(param0: ULocale): ListFormatter;
    public static getInstance(): ListFormatter;
}
