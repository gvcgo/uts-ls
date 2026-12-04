import DefaultImpls from '../../kotlin/time/ComparableTimeMark/DefaultImpls';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Comparable from '../../java/lang/Comparable';
import TimeMark from '../../kotlin/time/TimeMark';
export default interface ComparableTimeMark extends TimeMark, Comparable {
    static DefaultImpls: typeof DefaultImpls;
    compareTo(param0: ComparableTimeMark): number;
    plus-LRDsOJo(param0: number): ComparableTimeMark;
    equals(param0: Object | undefined): boolean;
    minus-UwyO8pc(param0: ComparableTimeMark): number;
    minus-LRDsOJo(param0: number): ComparableTimeMark;
    hashCode(): number;
}
