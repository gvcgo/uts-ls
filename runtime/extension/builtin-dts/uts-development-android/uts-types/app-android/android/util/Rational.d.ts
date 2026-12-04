import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Comparable from '../../java/lang/Comparable';
import Number from '../../java/lang/Number';
export default class Rational extends Number implements Comparable {
    public static class: Class<Rational>;
    public static ZERO: Rational;
    public static NEGATIVE_INFINITY: Rational;
    public static NaN: Rational;
    public static POSITIVE_INFINITY: Rational;
    public constructor(param0: number, param1: number);
    public isFinite(): boolean;
    public toString(): string;
    public equals(param0: Object): boolean;
    public doubleValue(): number;
    public shortValue(): number;
    public isZero(): boolean;
    public longValue(): number;
    public compareTo(param0: Rational): number;
    public isInfinite(): boolean;
    public getNumerator(): number;
    public getDenominator(): number;
    public compareTo(param0: Object): number;
    public isNaN(): boolean;
    public intValue(): number;
    public floatValue(): number;
    public hashCode(): number;
    public static parseRational(param0: string): Rational;
}
