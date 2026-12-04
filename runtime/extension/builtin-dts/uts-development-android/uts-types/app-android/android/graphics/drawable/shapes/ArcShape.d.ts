import Outline from '../../../../android/graphics/Outline';
import Canvas from '../../../../android/graphics/Canvas';
import Paint from '../../../../android/graphics/Paint';
import Shape from '../../../../android/graphics/drawable/shapes/Shape';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import RectShape from '../../../../android/graphics/drawable/shapes/RectShape';
export default class ArcShape extends RectShape {
    public static class: Class<ArcShape>;
    public constructor(param0: number, param1: number);
    public draw(param0: Canvas, param1: Paint): void;
    public clone(): Shape;
    public clone(): RectShape;
    public getSweepAngle(): number;
    public equals(param0: Object): boolean;
    public getStartAngle(): number;
    public clone(): Object;
    public getOutline(param0: Outline): void;
    public clone(): ArcShape;
    public hashCode(): number;
}
