import Companion from '../../kotlin/ranges/UIntProgression/Companion';
import Iterator from '../../java/util/Iterator';
import DefaultConstructorMarker from '../../kotlin/jvm/internal/DefaultConstructorMarker';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
import Iterable from '../../java/lang/Iterable';
export default class UIntProgression implements Iterable, KMappedMarker {
    public static class: Class<UIntProgression>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    public constructor(param0: number, param1: number, param2: number, param3: DefaultConstructorMarker);
    public toString(): string;
    public iterator(): Iterator<any>;
    public equals(param0: Object | undefined): boolean;
    public isEmpty(): boolean;
    public getFirst-pVg5ArA(): number;
    public getStep(): number;
    public getLast-pVg5ArA(): number;
    public hashCode(): number;
}
