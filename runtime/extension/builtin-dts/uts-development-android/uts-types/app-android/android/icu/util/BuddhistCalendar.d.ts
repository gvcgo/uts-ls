import TimeZone from '../../../android/icu/util/TimeZone';
import Locale from '../../../java/util/Locale';
import Date from '../../../java/util/Date';
import GregorianCalendar from '../../../android/icu/util/GregorianCalendar';
import Class from '../../../java/lang/Class';
import ULocale from '../../../android/icu/util/ULocale';
export default class BuddhistCalendar extends GregorianCalendar {
    public static class: Class<BuddhistCalendar>;
    public static BE: number;
    public constructor(param0: TimeZone);
    public constructor(param0: TimeZone, param1: ULocale);
    public constructor(param0: number, param1: number, param2: number);
    public constructor(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number);
    public constructor();
    public constructor(param0: Locale);
    public constructor(param0: ULocale);
    public constructor(param0: Date);
    public constructor(param0: TimeZone, param1: Locale);
    protected handleComputeMonthStart(param0: number, param1: number, param2: boolean): number;
    public getType(): string;
    protected handleGetLimit(param0: number, param1: number): number;
    protected handleComputeFields(param0: number): void;
    protected handleGetExtendedYear(): number;
}
