import AbstractCollection from '../../java/util/AbstractCollection';
import Collection from '../../java/util/Collection';
import Set from '../../java/util/Set';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class AbstractSet<E> extends AbstractCollection implements Set {
    public static class: Class<AbstractSet<any>>;
    protected constructor();
    public equals(param0: Object): boolean;
    public removeAll(param0: Collection<any>): boolean;
    public hashCode(): number;
}
