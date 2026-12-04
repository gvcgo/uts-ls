import OpenEndRange from '../../kotlin/ranges/OpenEndRange';
import Double from '../../java/lang/Double';
import Comparable from '../../java/lang/Comparable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class OpenEndDoubleRange implements OpenEndRange {
    public static class: Class<OpenEndDoubleRange>;
    public constructor(param0: number, param1: number);
    public toString(): string;
    public getStart(): Comparable<any>;
    public equals(param0: Object | undefined): boolean;
    public contains(param0: number): boolean;
    public getStart(): Double;
    public isEmpty(): boolean;
    public getEndExclusive(): Comparable<any>;
    public getEndExclusive(): Double;
    public contains(param0: Comparable<any>): boolean;
    public hashCode(): number;
}
