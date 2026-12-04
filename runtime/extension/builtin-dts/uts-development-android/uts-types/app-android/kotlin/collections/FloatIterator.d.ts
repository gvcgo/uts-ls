import Float from '../../java/lang/Float';
import Iterator from '../../java/util/Iterator';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
export default class FloatIterator implements Iterator, KMappedMarker {
    public static class: Class<FloatIterator>;
    public constructor();
    public next(): Object;
    public remove(): void;
    public nextFloat(): number;
    public next(): Float;
}
