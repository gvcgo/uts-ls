import Consumer from '../../java/util/function/Consumer';
import Predicate from '../../java/util/function/Predicate';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Function from '../../java/util/function/Function';
import Supplier from '../../java/util/function/Supplier';
export default class Optional<T> {
    public static class: Class<Optional<any>>;
    public flatMap<U>(param0: Function<any, any>): Optional<any>;
    public orElse(param0: Object): Object;
    public toString(): string;
    public equals(param0: Object): boolean;
    public orElseGet(param0: Supplier<any>): Object;
    public map<U>(param0: Function<any, any>): Optional<any>;
    public orElseThrow<X>(param0: Supplier<any>): Object;
    public get(): Object;
    public ifPresent(param0: Consumer<any>): void;
    public filter(param0: Predicate<any>): Optional<any>;
    public isPresent(): boolean;
    public hashCode(): number;
    public static ofNullable<T>(param0: Object): Optional<any>;
    public static of<T>(param0: Object): Optional<any>;
    public static empty<T>(): Optional<any>;
}
