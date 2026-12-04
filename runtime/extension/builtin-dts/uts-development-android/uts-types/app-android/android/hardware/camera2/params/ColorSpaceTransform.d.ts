import Rational from '../../../../android/util/Rational';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class ColorSpaceTransform {
    public static class: Class<ColorSpaceTransform>;
    public constructor(param0: Rational[]);
    public constructor(param0: number[]);
    public toString(): string;
    public copyElements(param0: number[], param1: number): void;
    public equals(param0: Object): boolean;
    public copyElements(param0: Rational[], param1: number): void;
    public getElement(param0: number, param1: number): Rational;
    public hashCode(): number;
}
