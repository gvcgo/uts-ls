import Iterator from '../../../java/util/Iterator';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import KMappedMarker from '../../../kotlin/jvm/internal/markers/KMappedMarker';
export default class ArrayIterator<T> implements Iterator, KMappedMarker {
    public static class: Class<ArrayIterator<any>>;
    public constructor(param0: Object[]);
    public hasNext(): boolean;
    public next(): Object;
    public remove(): void;
    public getArray(): Object[];
}
