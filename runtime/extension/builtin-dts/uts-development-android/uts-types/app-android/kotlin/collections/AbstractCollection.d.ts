import Iterator from '../../java/util/Iterator';
import Collection from '../../java/util/Collection';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
export default class AbstractCollection<E> implements Collection, KMappedMarker {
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
    public getSize(): number;
    public add(param0: Object): boolean;
    public addAll(param0: Collection<any>): boolean;
    public size(): number;
    public clear(): void;
    public retainAll(param0: Collection<any>): boolean;
    public toArray(): Object[];
}
