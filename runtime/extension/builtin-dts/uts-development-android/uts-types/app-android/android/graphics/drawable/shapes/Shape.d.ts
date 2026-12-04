import Outline from '../../../../android/graphics/Outline';
import Cloneable from '../../../../java/lang/Cloneable';
import Canvas from '../../../../android/graphics/Canvas';
import Paint from '../../../../android/graphics/Paint';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class Shape implements Cloneable {
    public static class: Class<Shape>;
    public constructor();
    public getWidth(): number;
    public draw(param0: Canvas, param1: Paint): void;
    protected onResize(param0: number, param1: number): void;
    public clone(): Shape;
    public equals(param0: Object): boolean;
    public resize(param0: number, param1: number): void;
    public getHeight(): number;
    public clone(): Object;
    public getOutline(param0: Outline): void;
    public hasAlpha(): boolean;
    public hashCode(): number;
}
