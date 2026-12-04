import Object from '../../../../java/lang/Object';
import UnaryOperator from '../../../../java/util/function/UnaryOperator';
import Class from '../../../../java/lang/Class';
import BinaryOperator from '../../../../java/util/function/BinaryOperator';
export default class AtomicReferenceFieldUpdater<T, V> {
    public static class: Class<AtomicReferenceFieldUpdater<any, any>>;
    protected constructor();
    public set(param0: Object, param1: Object): void;
    public get(param0: Object): Object;
    public getAndUpdate(param0: Object, param1: UnaryOperator<any>): Object;
    public weakCompareAndSet(param0: Object, param1: Object, param2: Object): boolean;
    public accumulateAndGet(param0: Object, param1: Object, param2: BinaryOperator<any>): Object;
    public getAndSet(param0: Object, param1: Object): Object;
    public lazySet(param0: Object, param1: Object): void;
    public updateAndGet(param0: Object, param1: UnaryOperator<any>): Object;
    public getAndAccumulate(param0: Object, param1: Object, param2: BinaryOperator<any>): Object;
    public compareAndSet(param0: Object, param1: Object, param2: Object): boolean;
    public static newUpdater<U, W>(param0: Class<any>, param1: Class<any>, param2: string): AtomicReferenceFieldUpdater<any, any>;
}
