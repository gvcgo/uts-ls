import OpenEndRange from '../../kotlin/ranges/OpenEndRange';
import Companion from '../../kotlin/ranges/UIntRange/Companion';
import ClosedRange from '../../kotlin/ranges/ClosedRange';
import UIntProgression from '../../kotlin/ranges/UIntProgression';
import DefaultConstructorMarker from '../../kotlin/jvm/internal/DefaultConstructorMarker';
import Comparable from '../../java/lang/Comparable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class UIntRange extends UIntProgression implements ClosedRange, OpenEndRange {
    public static class: Class<UIntRange>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    public constructor(param0: number, param1: number, param2: DefaultConstructorMarker);
    public toString(): string;
    public getStart(): Comparable<any>;
    public equals(param0: Object | undefined): boolean;
    public getEndInclusive(): Comparable<any>;
    public isEmpty(): boolean;
    public getEndExclusive(): Comparable<any>;
    public getEndExclusive-pVg5ArA(): number;
    public getEndInclusive-pVg5ArA(): number;
    public getStart-pVg5ArA(): number;
    public contains-WZ4Q5Ns(param0: number): boolean;
    public contains(param0: Comparable<any>): boolean;
    public hashCode(): number;
}
