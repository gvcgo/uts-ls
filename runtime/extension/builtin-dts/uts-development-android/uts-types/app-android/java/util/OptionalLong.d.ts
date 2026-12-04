import LongSupplier from '../../java/util/function/LongSupplier';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Supplier from '../../java/util/function/Supplier';
import LongConsumer from '../../java/util/function/LongConsumer';
export default class OptionalLong {
    public static class: Class<OptionalLong>;
    public toString(): string;
    public orElseThrow<X>(param0: Supplier<any>): number;
    public orElseGet(param0: LongSupplier): number;
    public equals(param0: Object): boolean;
    public getAsLong(): number;
    public orElse(param0: number): number;
    public ifPresent(param0: LongConsumer): void;
    public isPresent(): boolean;
    public hashCode(): number;
    public static of(param0: number): OptionalLong;
    public static empty(): OptionalLong;
}
