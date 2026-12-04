import OpenEndRange from '../../kotlin/ranges/OpenEndRange';
import Companion from '../../kotlin/ranges/IntRange/Companion';
import Integer from '../../java/lang/Integer';
import ClosedRange from '../../kotlin/ranges/ClosedRange';
import IntProgression from '../../kotlin/ranges/IntProgression';
import Comparable from '../../java/lang/Comparable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class IntRange extends IntProgression implements ClosedRange, OpenEndRange {
    public static class: Class<IntRange>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    public constructor(param0: number, param1: number);
    public toString(): string;
    public getStart(): Comparable<any>;
    public equals(param0: Object | undefined): boolean;
    public getEndInclusive(): Comparable<any>;
    public isEmpty(): boolean;
    public getEndExclusive(): Integer;
    public getEndExclusive(): Comparable<any>;
    public getStart(): Integer;
    public getEndInclusive(): Integer;
    public contains(param0: Comparable<any>): boolean;
    public contains(param0: number): boolean;
    public hashCode(): number;
}
