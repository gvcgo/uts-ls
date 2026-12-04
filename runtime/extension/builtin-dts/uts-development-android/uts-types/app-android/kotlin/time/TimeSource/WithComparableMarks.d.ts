import TimeSource from '../../../kotlin/time/TimeSource';
import ComparableTimeMark from '../../../kotlin/time/ComparableTimeMark';
import Class from '../../../java/lang/Class';
export default interface WithComparableMarks extends TimeSource {
    markNow(): ComparableTimeMark;
}
