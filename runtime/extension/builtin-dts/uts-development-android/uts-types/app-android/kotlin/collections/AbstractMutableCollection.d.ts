import KMutableCollection from '../../kotlin/jvm/internal/markers/KMutableCollection';
import AbstractCollection from '../../java/util/AbstractCollection';
import Collection from '../../java/util/Collection';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class AbstractMutableCollection<E> extends AbstractCollection implements Collection, KMutableCollection {
    public static class: Class<AbstractMutableCollection<any>>;
    protected constructor();
    public getSize(): number;
    public add(param0: Object): boolean;
    public size(): number;
}
