import OpenEndRange from '../../kotlin/ranges/OpenEndRange';
import Comparable from '../../java/lang/Comparable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class ComparableOpenEndRange<T> implements OpenEndRange {
    public static class: Class<ComparableOpenEndRange<any>>;
    public constructor(param0: Comparable<any>, param1: Comparable<any>);
    public toString(): string;
    public getStart(): Comparable<any>;
    public equals(param0: Object | undefined): boolean;
    public isEmpty(): boolean;
    public getEndExclusive(): Comparable<any>;
    public contains(param0: Comparable<any>): boolean;
    public hashCode(): number;
}
