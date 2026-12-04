import { DayOfWeek } from '../../../java/time/DayOfWeek';
import UnaryOperator from '../../../java/util/function/UnaryOperator';
import Class from '../../../java/lang/Class';
import TemporalAdjuster from '../../../java/time/temporal/TemporalAdjuster';
export default class TemporalAdjusters {
    public static class: Class<TemporalAdjusters>;
    public static nextOrSame(param0: DayOfWeek): TemporalAdjuster;
    public static firstDayOfMonth(): TemporalAdjuster;
    public static firstInMonth(param0: DayOfWeek): TemporalAdjuster;
    public static lastDayOfYear(): TemporalAdjuster;
    public static previous(param0: DayOfWeek): TemporalAdjuster;
    public static lastDayOfMonth(): TemporalAdjuster;
    public static lastInMonth(param0: DayOfWeek): TemporalAdjuster;
    public static previousOrSame(param0: DayOfWeek): TemporalAdjuster;
    public static firstDayOfNextYear(): TemporalAdjuster;
    public static ofDateAdjuster(param0: UnaryOperator<any>): TemporalAdjuster;
    public static dayOfWeekInMonth(param0: number, param1: DayOfWeek): TemporalAdjuster;
    public static firstDayOfNextMonth(): TemporalAdjuster;
    public static next(param0: DayOfWeek): TemporalAdjuster;
    public static firstDayOfYear(): TemporalAdjuster;
}
