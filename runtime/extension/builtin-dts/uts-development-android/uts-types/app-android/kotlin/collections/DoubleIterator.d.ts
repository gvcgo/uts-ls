import Iterator from '../../java/util/Iterator';
import Double from '../../java/lang/Double';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
export default class DoubleIterator implements Iterator, KMappedMarker {
    public static class: Class<DoubleIterator>;
    public constructor();
    public next(): Object;
    public nextDouble(): number;
    public remove(): void;
    public next(): Double;
}
