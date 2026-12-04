import Comparable from '../../java/lang/Comparable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import ClosedRange from '../../kotlin/ranges/ClosedRange';
export default class ComparableRange<T> implements ClosedRange {
    public static class: Class<ComparableRange<any>>;
    public constructor(param0: Comparable<any>, param1: Comparable<any>);
    public toString(): string;
    public getStart(): Comparable<any>;
    public equals(param0: Object | undefined): boolean;
    public getEndInclusive(): Comparable<any>;
    public isEmpty(): boolean;
    public contains(param0: Comparable<any>): boolean;
    public hashCode(): number;
}
