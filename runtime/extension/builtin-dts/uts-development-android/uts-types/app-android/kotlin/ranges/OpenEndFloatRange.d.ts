import OpenEndRange from '../../kotlin/ranges/OpenEndRange';
import Float from '../../java/lang/Float';
import Comparable from '../../java/lang/Comparable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class OpenEndFloatRange implements OpenEndRange {
    public static class: Class<OpenEndFloatRange>;
    public constructor(param0: number, param1: number);
    public toString(): string;
    public contains(param0: number): boolean;
    public getStart(): Comparable<any>;
    public equals(param0: Object | undefined): boolean;
    public isEmpty(): boolean;
    public getEndExclusive(): Comparable<any>;
    public getEndExclusive(): Float;
    public getStart(): Float;
    public contains(param0: Comparable<any>): boolean;
    public hashCode(): number;
}
