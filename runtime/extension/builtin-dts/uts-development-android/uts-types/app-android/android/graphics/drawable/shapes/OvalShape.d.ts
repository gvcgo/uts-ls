import Outline from '../../../../android/graphics/Outline';
import Canvas from '../../../../android/graphics/Canvas';
import Paint from '../../../../android/graphics/Paint';
import Shape from '../../../../android/graphics/drawable/shapes/Shape';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import RectShape from '../../../../android/graphics/drawable/shapes/RectShape';
export default class OvalShape extends RectShape {
    public static class: Class<OvalShape>;
    public constructor();
    public draw(param0: Canvas, param1: Paint): void;
    public clone(): Shape;
    public clone(): RectShape;
    public clone(): Object;
    public getOutline(param0: Outline): void;
    public clone(): OvalShape;
}
