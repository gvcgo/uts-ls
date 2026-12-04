import Path from '../../../../android/graphics/Path';
import Canvas from '../../../../android/graphics/Canvas';
import Paint from '../../../../android/graphics/Paint';
import Shape from '../../../../android/graphics/drawable/shapes/Shape';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class PathShape extends Shape {
    public static class: Class<PathShape>;
    public constructor(param0: Path, param1: number, param2: number);
    public draw(param0: Canvas, param1: Paint): void;
    protected onResize(param0: number, param1: number): void;
    public clone(): Shape;
    public clone(): PathShape;
    public equals(param0: Object): boolean;
    public clone(): Object;
    public hashCode(): number;
}
