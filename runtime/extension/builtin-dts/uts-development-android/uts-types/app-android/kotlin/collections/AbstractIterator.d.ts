import WhenMappings from '../../kotlin/collections/AbstractIterator/WhenMappings';
import Iterator from '../../java/util/Iterator';
import { State } from '../../kotlin/collections/State';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
export default class AbstractIterator<T> implements Iterator, KMappedMarker {
    public static class: Class<AbstractIterator<any>>;
    static WhenMappings: typeof WhenMappings;
    public constructor();
    public hasNext(): boolean;
    public next(): Object;
    protected computeNext(): void;
    public remove(): void;
    protected done(): void;
    protected setNext(param0: Object): void;
}
