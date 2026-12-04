import Double from '../../java/lang/Double';
import Comparable from '../../java/lang/Comparable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import ClosedFloatingPointRange from '../../kotlin/ranges/ClosedFloatingPointRange';
export default class ClosedDoubleRange implements ClosedFloatingPointRange {
    public static class: Class<ClosedDoubleRange>;
    public constructor(param0: number, param1: number);
    public toString(): string;
    public getStart(): Comparable<any>;
    public equals(param0: Object | undefined): boolean;
    public contains(param0: number): boolean;
    public getEndInclusive(): Comparable<any>;
    public getStart(): Double;
    public isEmpty(): boolean;
    public getEndInclusive(): Double;
    public lessThanOrEquals(param0: Comparable<any>, param1: Comparable<any>): boolean;
    public lessThanOrEquals(param0: number, param1: number): boolean;
    public contains(param0: Comparable<any>): boolean;
    public hashCode(): number;
}
