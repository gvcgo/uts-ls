import RectF from '../../../../android/graphics/RectF';
import Outline from '../../../../android/graphics/Outline';
import Canvas from '../../../../android/graphics/Canvas';
import Paint from '../../../../android/graphics/Paint';
import Shape from '../../../../android/graphics/drawable/shapes/Shape';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class RectShape extends Shape {
    public static class: Class<RectShape>;
    public constructor();
    public draw(param0: Canvas, param1: Paint): void;
    protected onResize(param0: number, param1: number): void;
    public clone(): Shape;
    public clone(): RectShape;
    protected rect(): RectF;
    public equals(param0: Object): boolean;
    public clone(): Object;
    public getOutline(param0: Outline): void;
    public hashCode(): number;
}
