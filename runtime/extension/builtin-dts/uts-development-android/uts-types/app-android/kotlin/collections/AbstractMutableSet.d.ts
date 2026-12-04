import AbstractSet from '../../java/util/AbstractSet';
import Set from '../../java/util/Set';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import KMutableSet from '../../kotlin/jvm/internal/markers/KMutableSet';
export default class AbstractMutableSet<E> extends AbstractSet implements Set, KMutableSet {
    public static class: Class<AbstractMutableSet<any>>;
    protected constructor();
    public getSize(): number;
    public add(param0: Object): boolean;
    public size(): number;
}
