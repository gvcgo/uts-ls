import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class AtomicStampedReference<V> {
    public static class: Class<AtomicStampedReference<any>>;
    public constructor(param0: Object, param1: number);
    public attemptStamp(param0: Object, param1: number): boolean;
    public set(param0: Object, param1: number): void;
    public compareAndSet(param0: Object, param1: Object, param2: number, param3: number): boolean;
    public getStamp(): number;
    public weakCompareAndSet(param0: Object, param1: Object, param2: number, param3: number): boolean;
    public get(param0: number[]): Object;
    public getReference(): Object;
}
