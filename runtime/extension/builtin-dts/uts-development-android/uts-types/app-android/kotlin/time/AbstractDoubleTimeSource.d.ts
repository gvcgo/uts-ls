import WithComparableMarks from '../../kotlin/time/TimeSource/WithComparableMarks';
import { DurationUnit } from '../../kotlin/time/DurationUnit';
import ComparableTimeMark from '../../kotlin/time/ComparableTimeMark';
import Class from '../../java/lang/Class';
import TimeMark from '../../kotlin/time/TimeMark';
export default class AbstractDoubleTimeSource implements WithComparableMarks {
    public static class: Class<AbstractDoubleTimeSource>;
    public constructor(param0: DurationUnit);
    public markNow(): ComparableTimeMark;
    public markNow(): TimeMark;
    protected getUnit(): DurationUnit;
    protected read(): number;
}
