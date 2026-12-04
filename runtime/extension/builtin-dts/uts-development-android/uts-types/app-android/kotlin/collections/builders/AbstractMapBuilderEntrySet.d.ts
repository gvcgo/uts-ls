import AbstractMutableSet from '../../../kotlin/collections/AbstractMutableSet';
import Entry from '../../../java/util/Map/Entry';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class AbstractMapBuilderEntrySet<E, K, V> extends AbstractMutableSet {
    public static class: Class<AbstractMapBuilderEntrySet<any, any, any>>;
    public constructor();
    public contains(param0: Object): boolean;
    public remove(param0: Object): boolean;
    public contains(param0: Entry<any, any>): boolean;
    public remove(param0: Entry<any, any>): boolean;
    public containsEntry(param0: Entry<any, any>): boolean;
}
