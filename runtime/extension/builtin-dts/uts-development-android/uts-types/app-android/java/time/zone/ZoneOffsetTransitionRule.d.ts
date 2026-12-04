import { Month } from '../../../java/time/Month';
import ZoneOffsetTransition from '../../../java/time/zone/ZoneOffsetTransition';
import Serializable from '../../../java/io/Serializable';
import { DayOfWeek } from '../../../java/time/DayOfWeek';
import LocalTime from '../../../java/time/LocalTime';
import { TimeDefinition } from '../../../java/time/zone/ZoneOffsetTransitionRule/TimeDefinition';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ZoneOffset from '../../../java/time/ZoneOffset';
export default class ZoneOffsetTransitionRule implements Serializable {
    public static class: Class<ZoneOffsetTransitionRule>;
    static TimeDefinition: typeof TimeDefinition;
    public constructor();
    public getTimeDefinition(): TimeDefinition;
    public toString(): string;
    public getLocalTime(): LocalTime;
    public equals(param0: Object): boolean;
    public createTransition(param0: number): ZoneOffsetTransition;
    public getOffsetBefore(): ZoneOffset;
    public isMidnightEndOfDay(): boolean;
    public getDayOfMonthIndicator(): number;
    public getStandardOffset(): ZoneOffset;
    public getOffsetAfter(): ZoneOffset;
    public getMonth(): Month;
    public getDayOfWeek(): DayOfWeek;
    public hashCode(): number;
    public static of(param0: Month, param1: number, param2: DayOfWeek, param3: LocalTime, param4: boolean, param5: TimeDefinition, param6: ZoneOffset, param7: ZoneOffset, param8: ZoneOffset): ZoneOffsetTransitionRule;
}
