import HashSet from '../../java/util/HashSet';
import Cloneable from '../../java/lang/Cloneable';
import Collection from '../../java/util/Collection';
import Set from '../../java/util/Set';
import Class from '../../java/lang/Class';
import Spliterator from '../../java/util/Spliterator';
import Serializable from '../../java/io/Serializable';
export default class LinkedHashSet<E> extends HashSet implements Set, Cloneable, Serializable {
    public static class: Class<LinkedHashSet<any>>;
    public constructor(param0: number);
    public constructor();
    public constructor(param0: Collection<any>);
    public constructor(param0: number, param1: number);
    public spliterator(): Spliterator<any>;
}
