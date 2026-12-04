import Iterator from '../../java/util/Iterator';
import Companion from '../../kotlin/collections/AbstractSet/Companion';
import Set from '../../java/util/Set';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import AbstractCollection from '../../kotlin/collections/AbstractCollection';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
export default class AbstractSet<E> extends AbstractCollection implements Set, KMappedMarker {
    public static class: Class<AbstractSet<any>>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    protected constructor();
    public equals(param0: Object | undefined): boolean;
    public iterator(): Iterator<any>;
    public hashCode(): number;
}
