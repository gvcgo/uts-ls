import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Segment from '../../../kotlinx/coroutines/internal/Segment';
export default class SegmentOrClosed<S> {
    public static class: Class<SegmentOrClosed<any>>;
    public toString(): string;
    public equals(param0: Object): boolean;
    public unbox-impl(): Object;
    public hashCode(): number;
    public static constructor-impl<S>(param0: Object | undefined): Object;
    public static getSegment-impl(param0: Object): Segment<any>;
    public static equals-impl(param0: Object, param1: Object): boolean;
    public static isClosed-impl(param0: Object): boolean;
    public static toString-impl(param0: Object): string;
    public static box-impl(param0: Object): SegmentOrClosed<any>;
    public static hashCode-impl(param0: Object): number;
    public static equals-impl0(param0: Object, param1: Object): boolean;
}
