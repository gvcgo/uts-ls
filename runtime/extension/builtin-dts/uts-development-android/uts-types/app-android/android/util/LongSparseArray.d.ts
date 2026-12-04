import Cloneable from '../../java/lang/Cloneable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class LongSparseArray<E> implements Cloneable {
    public static class: Class<LongSparseArray<any>>;
    public constructor(param0: number);
    public constructor();
    public toString(): string;
    public indexOfValue(param0: Object): number;
    public remove(param0: number): void;
    public keyAt(param0: number): number;
    public delete(param0: number): void;
    public valueAt(param0: number): Object;
    public get(param0: number): Object;
    public put(param0: number, param1: Object): void;
    public size(): number;
    public append(param0: number, param1: Object): void;
    public clone(): LongSparseArray<any>;
    public clone(): Object;
    public setValueAt(param0: number, param1: Object): void;
    public removeAt(param0: number): void;
    public clear(): void;
    public get(param0: number, param1: Object): Object;
    public indexOfKey(param0: number): number;
}
