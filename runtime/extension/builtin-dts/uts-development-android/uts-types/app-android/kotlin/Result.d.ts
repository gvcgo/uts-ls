import Throwable from '../java/lang/Throwable';
import Object from '../java/lang/Object';
import Companion from '../kotlin/Result/Companion';
import Class from '../java/lang/Class';
import Failure from '../kotlin/Result/Failure';
import Serializable from '../java/io/Serializable';
export default class Result<T> implements Serializable {
    public static class: Class<Result<any>>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    static Failure: typeof Failure;
    public toString(): string;
    public equals(param0: Object): boolean;
    public unbox-impl(): Object;
    public hashCode(): number;
    public static constructor-impl<T>(param0: Object | undefined): Object;
    public static exceptionOrNull-impl(param0: Object): Throwable | undefined;
    public static equals-impl(param0: Object, param1: Object): boolean;
    public static isFailure-impl(param0: Object): boolean;
    public static isSuccess-impl(param0: Object): boolean;
    public static toString-impl(param0: Object): string;
    public static box-impl(param0: Object): Result<any>;
    public static hashCode-impl(param0: Object): number;
    public static equals-impl0(param0: Object, param1: Object): boolean;
}
