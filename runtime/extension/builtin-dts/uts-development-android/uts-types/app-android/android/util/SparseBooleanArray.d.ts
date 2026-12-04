import Cloneable from '../../java/lang/Cloneable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class SparseBooleanArray implements Cloneable {
    public static class: Class<SparseBooleanArray>;
    public constructor(param0: number);
    public constructor();
    public get(param0: number, param1: boolean): boolean;
    public toString(): string;
    public equals(param0: Object): boolean;
    public get(param0: number): boolean;
    public put(param0: number, param1: boolean): void;
    public clone(): SparseBooleanArray;
    public keyAt(param0: number): number;
    public valueAt(param0: number): boolean;
    public setValueAt(param0: number, param1: boolean): void;
    public delete(param0: number): void;
    public indexOfValue(param0: boolean): number;
    public size(): number;
    public clone(): Object;
    public removeAt(param0: number): void;
    public clear(): void;
    public append(param0: number, param1: boolean): void;
    public indexOfKey(param0: number): number;
    public hashCode(): number;
}
