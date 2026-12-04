import WithComparableMarks from '../../../kotlin/time/TimeSource/WithComparableMarks';
import ComparableTimeMark from '../../../kotlin/time/ComparableTimeMark';
import ValueTimeMark from '../../../kotlin/time/TimeSource/Monotonic/ValueTimeMark';
import Class from '../../../java/lang/Class';
import TimeMark from '../../../kotlin/time/TimeMark';
export default class Monotonic implements WithComparableMarks {
    public static class: Class<Monotonic>;
    public static INSTANCE: Monotonic;
    static ValueTimeMark: typeof ValueTimeMark;
    public static markNow(): ComparableTimeMark;
    public static toString(): string;
    public static markNow-z9LOYto(): number;
    public static markNow(): TimeMark;
}
