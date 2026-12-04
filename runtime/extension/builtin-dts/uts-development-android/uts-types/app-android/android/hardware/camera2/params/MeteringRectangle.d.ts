import Rect from '../../../../android/graphics/Rect';
import Object from '../../../../java/lang/Object';
import Point from '../../../../android/graphics/Point';
import Class from '../../../../java/lang/Class';
import Size from '../../../../android/util/Size';
export default class MeteringRectangle {
    public static class: Class<MeteringRectangle>;
    public static METERING_WEIGHT_MIN: number;
    public static METERING_WEIGHT_DONT_CARE: number;
    public static METERING_WEIGHT_MAX: number;
    public constructor(param0: number, param1: number, param2: number, param3: number, param4: number);
    public constructor(param0: Rect, param1: number);
    public constructor(param0: Point, param1: Size, param2: number);
    public toString(): string;
    public getWidth(): number;
    public equals(param0: Object): boolean;
    public getY(): number;
    public getMeteringWeight(): number;
    public equals(param0: MeteringRectangle): boolean;
    public getUpperLeftPoint(): Point;
    public getX(): number;
    public getRect(): Rect;
    public getHeight(): number;
    public getSize(): Size;
    public hashCode(): number;
}
