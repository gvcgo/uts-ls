import Date from '../../../java/util/Date';
import TimeZone from '../../../java/util/TimeZone';
import Calendar from '../../../java/util/Calendar';
import Locale from '../../../java/util/Locale';
import Class from '../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setInstant(param0: number): Builder;
    public setLocale(param0: Locale): Builder;
    public setWeekDefinition(param0: number, param1: number): Builder;
    public setTimeOfDay(param0: number, param1: number, param2: number, param3: number): Builder;
    public setLenient(param0: boolean): Builder;
    public set(param0: number, param1: number): Builder;
    public setInstant(param0: Date): Builder;
    public setDate(param0: number, param1: number, param2: number): Builder;
    public setTimeOfDay(param0: number, param1: number, param2: number): Builder;
    public setWeekDate(param0: number, param1: number, param2: number): Builder;
    public setCalendarType(param0: string): Builder;
    public build(): Calendar;
    public setFields(param0: number[]): Builder;
    public setTimeZone(param0: TimeZone): Builder;
}
