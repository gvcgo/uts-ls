import Freezable from '../../../android/icu/util/Freezable';
import Cloneable from '../../../java/lang/Cloneable';
import PatternInfo from '../../../android/icu/text/DateIntervalInfo/PatternInfo';
import ULocale from '../../../android/icu/util/ULocale';
import Serializable from '../../../java/io/Serializable';
import Locale from '../../../java/util/Locale';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class DateIntervalInfo implements Cloneable, Freezable, Serializable {
    public static class: Class<DateIntervalInfo>;
    static PatternInfo: typeof PatternInfo;
    public constructor(param0: Locale);
    public constructor(param0: ULocale);
    public equals(param0: Object): boolean;
    public getFallbackIntervalPattern(): string;
    public getIntervalPattern(param0: string, param1: number): PatternInfo;
    public cloneAsThawed(): Object;
    public freeze(): Object;
    public isFrozen(): boolean;
    public setFallbackIntervalPattern(param0: string): void;
    public freeze(): DateIntervalInfo;
    public setIntervalPattern(param0: string, param1: number, param2: string): void;
    public getDefaultOrder(): boolean;
    public cloneAsThawed(): DateIntervalInfo;
    public clone(): Object;
    public hashCode(): number;
}
