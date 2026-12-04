import WithComparableMarks from '../../kotlin/time/TimeSource/WithComparableMarks';
import ComparableTimeMark from '../../kotlin/time/ComparableTimeMark';
import Class from '../../java/lang/Class';
import TimeMark from '../../kotlin/time/TimeMark';
export default class MonotonicTimeSource implements WithComparableMarks {
    public static class: Class<MonotonicTimeSource>;
    public static INSTANCE: MonotonicTimeSource;
    public static markNow(): ComparableTimeMark;
    public static toString(): string;
    public static elapsedFrom-6eNON_k(param0: number): number;
    public static markNow-z9LOYto(): number;
    public static markNow(): TimeMark;
    public static adjustReading-6QKq23U(param0: number, param1: number): number;
    public static differenceBetween-fRLX17w(param0: number, param1: number): number;
}
