import { TimeUnit } from '../../java/util/concurrent/TimeUnit';
import WhenMappings from '../../kotlin/time/DurationUnitKt__DurationUnitJvmKt/WhenMappings';
import { DurationUnit } from '../../kotlin/time/DurationUnit';
import Class from '../../java/lang/Class';
export default class DurationUnitKt__DurationUnitJvmKt {
    public static class: Class<DurationUnitKt__DurationUnitJvmKt>;
    static WhenMappings: typeof WhenMappings;
    public constructor();
    public static toDurationUnit(param0: TimeUnit): DurationUnit;
    public static convertDurationUnitOverflow(param0: number, param1: DurationUnit, param2: DurationUnit): number;
    public static convertDurationUnit(param0: number, param1: DurationUnit, param2: DurationUnit): number;
    public static convertDurationUnit(param0: number, param1: DurationUnit, param2: DurationUnit): number;
    public static toTimeUnit(param0: DurationUnit): TimeUnit;
}
