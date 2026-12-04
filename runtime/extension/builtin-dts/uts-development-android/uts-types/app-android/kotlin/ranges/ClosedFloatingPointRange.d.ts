import DefaultImpls from '../../kotlin/ranges/ClosedFloatingPointRange/DefaultImpls';
import Comparable from '../../java/lang/Comparable';
import Class from '../../java/lang/Class';
import ClosedRange from '../../kotlin/ranges/ClosedRange';
export default interface ClosedFloatingPointRange<T> extends ClosedRange {
    static DefaultImpls: typeof DefaultImpls;
    lessThanOrEquals(param0: Comparable<any>, param1: Comparable<any>): boolean;
    isEmpty(): boolean;
    contains(param0: Comparable<any>): boolean;
}
