import Float from '../../java/lang/Float';
import Comparable from '../../java/lang/Comparable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import ClosedFloatingPointRange from '../../kotlin/ranges/ClosedFloatingPointRange';
export default class ClosedFloatRange implements ClosedFloatingPointRange {
    public static class: Class<ClosedFloatRange>;
    public constructor(param0: number, param1: number);
    public toString(): string;
    public contains(param0: number): boolean;
    public getStart(): Comparable<any>;
    public equals(param0: Object | undefined): boolean;
    public getEndInclusive(): Comparable<any>;
    public isEmpty(): boolean;
    public lessThanOrEquals(param0: Comparable<any>, param1: Comparable<any>): boolean;
    public getStart(): Float;
    public lessThanOrEquals(param0: number, param1: number): boolean;
    public contains(param0: Comparable<any>): boolean;
    public getEndInclusive(): Float;
    public hashCode(): number;
}
