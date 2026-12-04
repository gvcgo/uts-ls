import PointF from '../../../../android/graphics/PointF';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class TonemapCurve {
    public static class: Class<TonemapCurve>;
    public static CHANNEL_GREEN: number;
    public static CHANNEL_RED: number;
    public static LEVEL_WHITE: number;
    public static POINT_SIZE: number;
    public static CHANNEL_BLUE: number;
    public static LEVEL_BLACK: number;
    public constructor(param0: number[], param1: number[], param2: number[]);
    public getPointCount(param0: number): number;
    public toString(): string;
    public equals(param0: Object): boolean;
    public copyColorCurve(param0: number, param1: number[], param2: number): void;
    public getPoint(param0: number, param1: number): PointF;
    public hashCode(): number;
}
