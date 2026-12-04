import Iterator from '../../java/util/Iterator';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
import Integer from '../../java/lang/Integer';
export default class IntIterator implements Iterator, KMappedMarker {
    public static class: Class<IntIterator>;
    public constructor();
    public next(): Object;
    public next(): Integer;
    public remove(): void;
    public nextInt(): number;
}
