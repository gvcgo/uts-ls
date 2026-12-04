import Companion from '../../kotlin/collections/AbstractList/Companion';
import List from '../../java/util/List';
import Iterator from '../../java/util/Iterator';
import ListIterator from '../../java/util/ListIterator';
import Collection from '../../java/util/Collection';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import AbstractCollection from '../../kotlin/collections/AbstractCollection';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
export default class AbstractList<E> extends AbstractCollection implements List, KMappedMarker {
    public static class: Class<AbstractList<any>>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    protected constructor();
    public iterator(): Iterator<any>;
    public equals(param0: Object | undefined): boolean;
    public listIterator(): ListIterator<any>;
    public listIterator(param0: number): ListIterator<any>;
    public add(param0: number, param1: Object): void;
    public getSize(): number;
    public indexOf(param0: Object): number;
    public set(param0: number, param1: Object): Object;
    public subList(param0: number, param1: number): List<any>;
    public lastIndexOf(param0: Object): number;
    public get(param0: number): Object;
    public hashCode(): number;
    public addAll(param0: number, param1: Collection<any>): boolean;
    public remove(param0: number): Object;
}
