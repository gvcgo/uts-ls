import DoubleSupplier from '../../java/util/function/DoubleSupplier';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import DoubleConsumer from '../../java/util/function/DoubleConsumer';
import Supplier from '../../java/util/function/Supplier';
export default class OptionalDouble {
    public static class: Class<OptionalDouble>;
    public ifPresent(param0: DoubleConsumer): void;
    public orElseGet(param0: DoubleSupplier): number;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getAsDouble(): number;
    public orElseThrow<X>(param0: Supplier<any>): number;
    public orElse(param0: number): number;
    public isPresent(): boolean;
    public hashCode(): number;
    public static of(param0: number): OptionalDouble;
    public static empty(): OptionalDouble;
}
