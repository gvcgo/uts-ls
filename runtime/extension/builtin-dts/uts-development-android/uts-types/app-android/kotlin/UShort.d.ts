import Companion from '../kotlin/UShort/Companion';
import Object from '../java/lang/Object';
import Class from '../java/lang/Class';
import Comparable from '../java/lang/Comparable';
import UIntRange from '../kotlin/ranges/UIntRange';
export default class UShort implements Comparable {
    public static class: Class<UShort>;
    public static Companion: Companion;
    public static SIZE_BYTES: number;
    public static MAX_VALUE: number;
    public static SIZE_BITS: number;
    public static MIN_VALUE: number;
    static Companion: typeof Companion;
    public toString(): string;
    public hashCode(): number;
    public equals(param0: Object): boolean;
    public unbox-impl(): number;
    public compareTo(param0: Object): number;
    public static equals-impl0(param0: number, param1: number): boolean;
    public static box-impl(param0: number): UShort;
    public static constructor-impl(param0: number): number;
    public static hashCode-impl(param0: number): number;
    public static toString-impl(param0: number): string;
    public static equals-impl(param0: number, param1: Object): boolean;
}
