import Iterator from '../../java/util/Iterator';
import Class from '../../java/lang/Class';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
import Function0 from '../../kotlin/jvm/functions/Function0';
import Iterable from '../../java/lang/Iterable';
export default class IndexingIterable<T> implements Iterable, KMappedMarker {
    public static class: Class<IndexingIterable<any>>;
    public constructor(param0: Function0<any>);
    public iterator(): Iterator<any>;
}
