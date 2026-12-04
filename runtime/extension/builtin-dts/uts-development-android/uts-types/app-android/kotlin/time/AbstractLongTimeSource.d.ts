import WithComparableMarks from '../../kotlin/time/TimeSource/WithComparableMarks';
import { DurationUnit } from '../../kotlin/time/DurationUnit';
import ComparableTimeMark from '../../kotlin/time/ComparableTimeMark';
import Class from '../../java/lang/Class';
import TimeMark from '../../kotlin/time/TimeMark';
export default class AbstractLongTimeSource implements WithComparableMarks {
    public static class: Class<AbstractLongTimeSource>;
    public constructor(param0: DurationUnit);
    public markNow(): ComparableTimeMark;
    protected read(): number;
    public markNow(): TimeMark;
    protected getUnit(): DurationUnit;
}
