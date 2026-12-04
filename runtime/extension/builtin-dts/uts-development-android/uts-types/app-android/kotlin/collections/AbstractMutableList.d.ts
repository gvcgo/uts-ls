import List from '../../java/util/List';
import KMutableList from '../../kotlin/jvm/internal/markers/KMutableList';
import AbstractList from '../../java/util/AbstractList';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class AbstractMutableList<E> extends AbstractList implements List, KMutableList {
    public static class: Class<AbstractMutableList<any>>;
    protected constructor();
    public getSize(): number;
    public set(param0: number, param1: Object): Object;
    public removeAt(param0: number): Object;
    public add(param0: Object): boolean;
    public size(): number;
    public remove(param0: number): Object;
    public add(param0: number, param1: Object): void;
}
