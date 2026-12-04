import DefaultImpls from '../../kotlin/ranges/OpenEndRange/DefaultImpls';
import Comparable from '../../java/lang/Comparable';
import Class from '../../java/lang/Class';
export default interface OpenEndRange<T> {
    static DefaultImpls: typeof DefaultImpls;
    getStart(): Comparable<any>;
    isEmpty(): boolean;
    getEndExclusive(): Comparable<any>;
    contains(param0: Comparable<any>): boolean;
}
