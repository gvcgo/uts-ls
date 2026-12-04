import LongUnaryOperator from '../../../../java/util/function/LongUnaryOperator';
import LongBinaryOperator from '../../../../java/util/function/LongBinaryOperator';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class AtomicLongFieldUpdater<T> {
    public static class: Class<AtomicLongFieldUpdater<any>>;
    protected constructor();
    public getAndSet(param0: Object, param1: number): number;
    public weakCompareAndSet(param0: Object, param1: number, param2: number): boolean;
    public getAndIncrement(param0: Object): number;
    public set(param0: Object, param1: number): void;
    public lazySet(param0: Object, param1: number): void;
    public getAndUpdate(param0: Object, param1: LongUnaryOperator): number;
    public updateAndGet(param0: Object, param1: LongUnaryOperator): number;
    public compareAndSet(param0: Object, param1: number, param2: number): boolean;
    public getAndDecrement(param0: Object): number;
    public decrementAndGet(param0: Object): number;
    public get(param0: Object): number;
    public getAndAdd(param0: Object, param1: number): number;
    public addAndGet(param0: Object, param1: number): number;
    public accumulateAndGet(param0: Object, param1: number, param2: LongBinaryOperator): number;
    public getAndAccumulate(param0: Object, param1: number, param2: LongBinaryOperator): number;
    public incrementAndGet(param0: Object): number;
    public static newUpdater<U>(param0: Class<any>, param1: string): AtomicLongFieldUpdater<any>;
}
