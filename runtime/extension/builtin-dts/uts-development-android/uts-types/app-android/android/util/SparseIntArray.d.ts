import Cloneable from '../../java/lang/Cloneable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class SparseIntArray implements Cloneable {
    public static class: Class<SparseIntArray>;
    public constructor(param0: number);
    public constructor();
    public toString(): string;
    public indexOfValue(param0: number): number;
    public get(param0: number, param1: number): number;
    public keyAt(param0: number): number;
    public append(param0: number, param1: number): void;
    public delete(param0: number): void;
    public get(param0: number): number;
    public size(): number;
    public clone(): Object;
    public removeAt(param0: number): void;
    public clear(): void;
    public clone(): SparseIntArray;
    public put(param0: number, param1: number): void;
    public valueAt(param0: number): number;
    public setValueAt(param0: number, param1: number): void;
    public indexOfKey(param0: number): number;
}
