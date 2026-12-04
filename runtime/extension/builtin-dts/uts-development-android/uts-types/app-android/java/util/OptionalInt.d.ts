import IntConsumer from '../../java/util/function/IntConsumer';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Supplier from '../../java/util/function/Supplier';
import IntSupplier from '../../java/util/function/IntSupplier';
export default class OptionalInt {
    public static class: Class<OptionalInt>;
    public orElse(param0: number): number;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getAsInt(): number;
    public ifPresent(param0: IntConsumer): void;
    public orElseGet(param0: IntSupplier): number;
    public isPresent(): boolean;
    public orElseThrow<X>(param0: Supplier<any>): number;
    public hashCode(): number;
    public static of(param0: number): OptionalInt;
    public static empty(): OptionalInt;
}
