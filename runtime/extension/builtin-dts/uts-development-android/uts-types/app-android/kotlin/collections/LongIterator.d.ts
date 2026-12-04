import Iterator from '../../java/util/Iterator';
import Long from '../../java/lang/Long';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
export default class LongIterator implements Iterator, KMappedMarker {
    public static class: Class<LongIterator>;
    public constructor();
    public next(): Object;
    public remove(): void;
    public nextLong(): number;
    public next(): Long;
}
