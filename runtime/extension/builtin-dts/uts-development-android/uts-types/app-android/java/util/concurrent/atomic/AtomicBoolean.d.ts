import Class from '../../../../java/lang/Class';
import Serializable from '../../../../java/io/Serializable';
export default class AtomicBoolean implements Serializable {
    public static class: Class<AtomicBoolean>;
    public constructor();
    public constructor(param0: boolean);
    public get(): boolean;
    public getAndSet(param0: boolean): boolean;
    public toString(): string;
    public weakCompareAndSet(param0: boolean, param1: boolean): boolean;
    public set(param0: boolean): void;
    public lazySet(param0: boolean): void;
    public compareAndSet(param0: boolean, param1: boolean): boolean;
}
