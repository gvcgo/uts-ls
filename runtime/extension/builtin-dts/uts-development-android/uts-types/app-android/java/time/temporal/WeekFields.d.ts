import TemporalField from '../../../java/time/temporal/TemporalField';
import TemporalUnit from '../../../java/time/temporal/TemporalUnit';
import Serializable from '../../../java/io/Serializable';
import Locale from '../../../java/util/Locale';
import { DayOfWeek } from '../../../java/time/DayOfWeek';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class WeekFields implements Serializable {
    public static class: Class<WeekFields>;
    public static WEEK_BASED_YEARS: TemporalUnit;
    public static SUNDAY_START: WeekFields;
    public static ISO: WeekFields;
    public toString(): string;
    public getFirstDayOfWeek(): DayOfWeek;
    public equals(param0: Object): boolean;
    public weekOfMonth(): TemporalField;
    public weekOfYear(): TemporalField;
    public getMinimalDaysInFirstWeek(): number;
    public weekBasedYear(): TemporalField;
    public dayOfWeek(): TemporalField;
    public weekOfWeekBasedYear(): TemporalField;
    public hashCode(): number;
    public static of(param0: Locale): WeekFields;
    public static of(param0: DayOfWeek, param1: number): WeekFields;
}
