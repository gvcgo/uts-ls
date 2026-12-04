import RectF from '../../../../android/graphics/RectF';
import Outline from '../../../../android/graphics/Outline';
import Canvas from '../../../../android/graphics/Canvas';
import Paint from '../../../../android/graphics/Paint';
import Shape from '../../../../android/graphics/drawable/shapes/Shape';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import RectShape from '../../../../android/graphics/drawable/shapes/RectShape';
export default class RoundRectShape extends RectShape {
    public static class: Class<RoundRectShape>;
    public constructor(param0: number[], param1: RectF, param2: number[]);
    public draw(param0: Canvas, param1: Paint): void;
    protected onResize(param0: number, param1: number): void;
    public clone(): Shape;
    public clone(): RectShape;
    public equals(param0: Object): boolean;
    public clone(): Object;
    public getOutline(param0: Outline): void;
    public clone(): RoundRectShape;
    public hashCode(): number;
}
