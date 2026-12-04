import Iterator from '../../java/util/Iterator';
import IndexedValue from '../../kotlin/collections/IndexedValue';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
export default class IndexingIterator<T> implements Iterator, KMappedMarker {
    public static class: Class<IndexingIterator<any>>;
    public constructor(param0: Iterator<any>);
    public hasNext(): boolean;
    public next(): Object;
    public remove(): void;
    public next(): IndexedValue<any>;
}
