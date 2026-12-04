import OpenEndRange from '../../kotlin/ranges/OpenEndRange';
import ClosedRange from '../../kotlin/ranges/ClosedRange';
import ULongProgression from '../../kotlin/ranges/ULongProgression';
import DefaultConstructorMarker from '../../kotlin/jvm/internal/DefaultConstructorMarker';
import Companion from '../../kotlin/ranges/ULongRange/Companion';
import Comparable from '../../java/lang/Comparable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class ULongRange extends ULongProgression implements ClosedRange, OpenEndRange {
    public static class: Class<ULongRange>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    public constructor(param0: number, param1: number, param2: DefaultConstructorMarker);
    public toString(): string;
    public getStart(): Comparable<any>;
    public equals(param0: Object | undefined): boolean;
    public getEndInclusive-s-VKNKU(): number;
    public getEndInclusive(): Comparable<any>;
    public isEmpty(): boolean;
    public getEndExclusive(): Comparable<any>;
    public contains-VKZWuLQ(param0: number): boolean;
    public getEndExclusive-s-VKNKU(): number;
    public getStart-s-VKNKU(): number;
    public contains(param0: Comparable<any>): boolean;
    public hashCode(): number;
}
