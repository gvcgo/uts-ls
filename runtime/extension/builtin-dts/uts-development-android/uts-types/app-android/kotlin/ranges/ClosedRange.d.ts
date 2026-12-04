import DefaultImpls from '../../kotlin/ranges/ClosedRange/DefaultImpls';
import Comparable from '../../java/lang/Comparable';
import Class from '../../java/lang/Class';
export default interface ClosedRange<T> {
    static DefaultImpls: typeof DefaultImpls;
    getStart(): Comparable<any>;
    getEndInclusive(): Comparable<any>;
    isEmpty(): boolean;
    contains(param0: Comparable<any>): boolean;
}
