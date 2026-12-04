import IntUnaryOperator from '../../../../java/util/function/IntUnaryOperator';
import IntBinaryOperator from '../../../../java/util/function/IntBinaryOperator';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class AtomicIntegerFieldUpdater<T> {
    public static class: Class<AtomicIntegerFieldUpdater<any>>;
    protected constructor();
    public getAndSet(param0: Object, param1: number): number;
    public updateAndGet(param0: Object, param1: IntUnaryOperator): number;
    public accumulateAndGet(param0: Object, param1: number, param2: IntBinaryOperator): number;
    public weakCompareAndSet(param0: Object, param1: number, param2: number): boolean;
    public set(param0: Object, param1: number): void;
    public getAndIncrement(param0: Object): number;
    public getAndUpdate(param0: Object, param1: IntUnaryOperator): number;
    public lazySet(param0: Object, param1: number): void;
    public getAndDecrement(param0: Object): number;
    public compareAndSet(param0: Object, param1: number, param2: number): boolean;
    public decrementAndGet(param0: Object): number;
    public getAndAdd(param0: Object, param1: number): number;
    public get(param0: Object): number;
    public incrementAndGet(param0: Object): number;
    public addAndGet(param0: Object, param1: number): number;
    public getAndAccumulate(param0: Object, param1: number, param2: IntBinaryOperator): number;
    public static newUpdater<U>(param0: Class<any>, param1: string): AtomicIntegerFieldUpdater<any>;
}
