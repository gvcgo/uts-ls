import Iterator from '../../java/util/Iterator';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Byte from '../../java/lang/Byte';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
export default class ByteIterator implements Iterator, KMappedMarker {
    public static class: Class<ByteIterator>;
    public constructor();
    public next(): Object;
    public remove(): void;
    public next(): Byte;
    public nextByte(): number;
}
