import Throwable from '../../../java/lang/Throwable';
import Failed from '../../../kotlinx/coroutines/channels/ChannelResult/Failed';
import Closed from '../../../kotlinx/coroutines/channels/ChannelResult/Closed';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Companion from '../../../kotlinx/coroutines/channels/ChannelResult/Companion';
export default class ChannelResult<T> {
    public static class: Class<ChannelResult<any>>;
    public static Companion: Companion;
    static Failed: typeof Failed;
    static Companion: typeof Companion;
    static Closed: typeof Closed;
    public toString(): string;
    public equals(param0: Object): boolean;
    public unbox-impl(): Object;
    public hashCode(): number;
    public static constructor-impl<T>(param0: Object | undefined): Object;
    public static exceptionOrNull-impl(param0: Object): Throwable | undefined;
    public static equals-impl(param0: Object, param1: Object): boolean;
    public static isFailure-impl(param0: Object): boolean;
    public static isSuccess-impl(param0: Object): boolean;
    public static box-impl(param0: Object): ChannelResult<any>;
    public static isClosed-impl(param0: Object): boolean;
    public static toString-impl(param0: Object): string;
    public static getOrThrow-impl(param0: Object): Object;
    public static hashCode-impl(param0: Object): number;
    public static getOrNull-impl(param0: Object): Object | undefined;
    public static equals-impl0(param0: Object, param1: Object): boolean;
}
