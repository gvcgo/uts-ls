import Iterator from '../../java/util/Iterator';
import Short from '../../java/lang/Short';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
export default class ShortIterator implements Iterator, KMappedMarker {
    public static class: Class<ShortIterator>;
    public constructor();
    public next(): Short;
    public next(): Object;
    public nextShort(): number;
    public remove(): void;
}
