import Iterator from '../../java/util/Iterator';
import IntIterator from '../../kotlin/collections/IntIterator';
import Companion from '../../kotlin/ranges/IntProgression/Companion';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
import Iterable from '../../java/lang/Iterable';
export default class IntProgression implements Iterable, KMappedMarker {
    public static class: Class<IntProgression>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    public constructor(param0: number, param1: number, param2: number);
    public toString(): string;
    public equals(param0: Object | undefined): boolean;
    public iterator(): Iterator<any>;
    public isEmpty(): boolean;
    public getLast(): number;
    public getStep(): number;
    public iterator(): IntIterator;
    public getFirst(): number;
    public hashCode(): number;
}
