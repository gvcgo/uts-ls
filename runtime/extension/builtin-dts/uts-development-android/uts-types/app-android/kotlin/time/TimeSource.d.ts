import Companion from '../../kotlin/time/TimeSource/Companion';
import WithComparableMarks from '../../kotlin/time/TimeSource/WithComparableMarks';
import Class from '../../java/lang/Class';
import TimeMark from '../../kotlin/time/TimeMark';
import Monotonic from '../../kotlin/time/TimeSource/Monotonic';
export default interface TimeSource {
    static Companion: Companion;
    static Companion: typeof Companion;
    static WithComparableMarks: typeof WithComparableMarks;
    static Monotonic: typeof Monotonic;
    markNow(): TimeMark;
}
