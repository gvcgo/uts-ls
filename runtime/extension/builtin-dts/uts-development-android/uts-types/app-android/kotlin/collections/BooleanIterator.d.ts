import Iterator from '../../java/util/Iterator';
import Boolean from '../../java/lang/Boolean';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
export default class BooleanIterator implements Iterator, KMappedMarker {
    public static class: Class<BooleanIterator>;
    public constructor();
    public next(): Object;
    public remove(): void;
    public next(): Boolean;
    public nextBoolean(): boolean;
}
