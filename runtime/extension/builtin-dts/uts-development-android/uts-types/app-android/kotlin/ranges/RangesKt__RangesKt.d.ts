import OpenEndRange from '../../kotlin/ranges/OpenEndRange';
import Comparable from '../../java/lang/Comparable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Number from '../../java/lang/Number';
import ClosedFloatingPointRange from '../../kotlin/ranges/ClosedFloatingPointRange';
import ClosedRange from '../../kotlin/ranges/ClosedRange';
export default class RangesKt__RangesKt {
    public static class: Class<RangesKt__RangesKt>;
    public constructor();
    public static rangeTo(param0: number, param1: number): ClosedFloatingPointRange<any>;
    public static rangeUntil<T>(param0: Comparable<any>, param1: Comparable<any>): OpenEndRange<any>;
    public static rangeTo(param0: number, param1: number): ClosedFloatingPointRange<any>;
    public static checkStepIsPositive(param0: boolean, param1: Number): void;
    public static rangeUntil(param0: number, param1: number): OpenEndRange<any>;
    public static rangeTo<T>(param0: Comparable<any>, param1: Comparable<any>): ClosedRange<any>;
    public static rangeUntil(param0: number, param1: number): OpenEndRange<any>;
}
