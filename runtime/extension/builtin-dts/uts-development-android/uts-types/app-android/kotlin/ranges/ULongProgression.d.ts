import Iterator from '../../java/util/Iterator';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
import Iterable from '../../java/lang/Iterable';
import Companion from '../../kotlin/ranges/ULongProgression/Companion';
import DefaultConstructorMarker from '../../kotlin/jvm/internal/DefaultConstructorMarker';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class ULongProgression implements Iterable, KMappedMarker {
    public static class: Class<ULongProgression>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    public constructor(param0: number, param1: number, param2: number, param3: DefaultConstructorMarker);
    public toString(): string;
    public iterator(): Iterator<any>;
    public equals(param0: Object | undefined): boolean;
    public isEmpty(): boolean;
    public getStep(): number;
    public getFirst-s-VKNKU(): number;
    public getLast-s-VKNKU(): number;
    public hashCode(): number;
}
