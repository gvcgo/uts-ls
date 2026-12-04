import Iterator from '../../java/util/Iterator';
import CharIterator from '../../kotlin/collections/CharIterator';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
import Iterable from '../../java/lang/Iterable';
import Companion from '../../kotlin/ranges/CharProgression/Companion';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class CharProgression implements Iterable, KMappedMarker {
    public static class: Class<CharProgression>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    public constructor(param0: string, param1: string, param2: number);
    public toString(): string;
    public equals(param0: Object | undefined): boolean;
    public iterator(): Iterator<any>;
    public getFirst(): string;
    public isEmpty(): boolean;
    public getLast(): string;
    public getStep(): number;
    public iterator(): CharIterator;
    public hashCode(): number;
}
