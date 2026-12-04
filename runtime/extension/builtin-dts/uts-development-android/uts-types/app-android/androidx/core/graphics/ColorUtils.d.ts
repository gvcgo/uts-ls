import Color from '../../../android/graphics/Color';
import ThreadLocal from '../../../java/lang/ThreadLocal';
import Class from '../../../java/lang/Class';
export default class ColorUtils {
    public static class: Class<ColorUtils>;
    public static RGBToHSL(param0: number, param1: number, param2: number, param3: number[]): void;
    public static HSLToColor(param0: number[]): number;
    public static XYZToLAB(param0: number, param1: number, param2: number, param3: number[]): void;
    public static calculateContrast(param0: number, param1: number): number;
    public static colorToLAB(param0: number, param1: number[]): void;
    public static setAlphaComponent(param0: number, param1: number): number;
    public static calculateLuminance(param0: number): number;
    public static distanceEuclidean(param0: number[], param1: number[]): number;
    public static colorToXYZ(param0: number, param1: number[]): void;
    public static LABToXYZ(param0: number, param1: number, param2: number, param3: number[]): void;
    public static RGBToLAB(param0: number, param1: number, param2: number, param3: number[]): void;
    public static LABToColor(param0: number, param1: number, param2: number): number;
    public static compositeColors(param0: number, param1: number): number;
    public static calculateMinimumAlpha(param0: number, param1: number, param2: number): number;
    public static circularInterpolate(param0: number, param1: number, param2: number): number;
    public static colorToHSL(param0: number, param1: number[]): void;
    public static compositeColors(param0: Color, param1: Color): Color;
    public static blendARGB(param0: number, param1: number, param2: number): number;
    public static blendHSL(param0: number[], param1: number[], param2: number, param3: number[]): void;
    public static RGBToXYZ(param0: number, param1: number, param2: number, param3: number[]): void;
    public static XYZToColor(param0: number, param1: number, param2: number): number;
    public static blendLAB(param0: number[], param1: number[], param2: number, param3: number[]): void;
}
