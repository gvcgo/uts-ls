import Iterator from '../../java/util/Iterator';
import Collection from '../../java/util/Collection';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class AbstractCollection<E> implements Collection {
    public static class: Class<AbstractCollection<any>>;
    protected constructor();
    public contains(param0: Object): boolean;
    public toString(): string;
    public iterator(): Iterator<any>;
    public remove(param0: Object): boolean;
    public toArray<T>(param0: Object[]): Object[];
    public removeAll(param0: Collection<any>): boolean;
    public isEmpty(): boolean;
    public containsAll(param0: Collection<any>): boolean;
    public add(param0: Object): boolean;
    public size(): number;
    public addAll(param0: Collection<any>): boolean;
    public clear(): void;
    public retainAll(param0: Collection<any>): boolean;
    public toArray(): Object[];
}
