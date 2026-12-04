import Object from '../../../../java/lang/Object';
import UnaryOperator from '../../../../java/util/function/UnaryOperator';
import Class from '../../../../java/lang/Class';
import BinaryOperator from '../../../../java/util/function/BinaryOperator';
import Serializable from '../../../../java/io/Serializable';
export default class AtomicReference<V> implements Serializable {
    public static class: Class<AtomicReference<any>>;
    public constructor(param0: Object);
    public constructor();
    public toString(): string;
    public lazySet(param0: Object): void;
    public weakCompareAndSet(param0: Object, param1: Object): boolean;
    public getAndSet(param0: Object): Object;
    public compareAndSet(param0: Object, param1: Object): boolean;
    public get(): Object;
    public getAndUpdate(param0: UnaryOperator<any>): Object;
    public accumulateAndGet(param0: Object, param1: BinaryOperator<any>): Object;
    public getAndAccumulate(param0: Object, param1: BinaryOperator<any>): Object;
    public updateAndGet(param0: UnaryOperator<any>): Object;
    public set(param0: Object): void;
}
