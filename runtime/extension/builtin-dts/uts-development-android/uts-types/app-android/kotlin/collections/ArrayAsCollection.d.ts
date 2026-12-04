import Iterator from '../../java/util/Iterator';
import Collection from '../../java/util/Collection';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
export default class ArrayAsCollection<T> implements Collection, KMappedMarker {
    public static class: Class<ArrayAsCollection<any>>;
    public constructor(param0: Object[], param1: boolean);
    public contains(param0: Object): boolean;
    public iterator(): Iterator<any>;
    public remove(param0: Object): boolean;
    public removeAll(param0: Collection<any>): boolean;
    public toArray<T>(param0: Object[]): Object[];
    public isEmpty(): boolean;
    public containsAll(param0: Collection<any>): boolean;
    public getValues(): Object[];
    public getSize(): number;
    public add(param0: Object): boolean;
    public addAll(param0: Collection<any>): boolean;
    public size(): number;
    public isVarargs(): boolean;
    public clear(): void;
    public retainAll(param0: Collection<any>): boolean;
    public toArray(): Object[];
}
