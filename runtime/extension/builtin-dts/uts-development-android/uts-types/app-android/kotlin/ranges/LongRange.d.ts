import OpenEndRange from '../../kotlin/ranges/OpenEndRange';
import Companion from '../../kotlin/ranges/LongRange/Companion';
import LongProgression from '../../kotlin/ranges/LongProgression';
import ClosedRange from '../../kotlin/ranges/ClosedRange';
import Long from '../../java/lang/Long';
import Comparable from '../../java/lang/Comparable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class LongRange extends LongProgression implements ClosedRange, OpenEndRange {
    public static class: Class<LongRange>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    public constructor(param0: number, param1: number);
    public getEndExclusive(): Long;
    public toString(): string;
    public getStart(): Comparable<any>;
    public equals(param0: Object | undefined): boolean;
    public getEndInclusive(): Comparable<any>;
    public getEndInclusive(): Long;
    public isEmpty(): boolean;
    public getEndExclusive(): Comparable<any>;
    public getStart(): Long;
    public contains(param0: number): boolean;
    public contains(param0: Comparable<any>): boolean;
    public hashCode(): number;
}
