import Iterator from '../../java/util/Iterator';
import LongIterator from '../../kotlin/collections/LongIterator';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
import Iterable from '../../java/lang/Iterable';
import Companion from '../../kotlin/ranges/LongProgression/Companion';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class LongProgression implements Iterable, KMappedMarker {
    public static class: Class<LongProgression>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    public constructor(param0: number, param1: number, param2: number);
    public toString(): string;
    public getLast(): number;
    public equals(param0: Object | undefined): boolean;
    public iterator(): Iterator<any>;
    public iterator(): LongIterator;
    public isEmpty(): boolean;
    public getStep(): number;
    public getFirst(): number;
    public hashCode(): number;
}
