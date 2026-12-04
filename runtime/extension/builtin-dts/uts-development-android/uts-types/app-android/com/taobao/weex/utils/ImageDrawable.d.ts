import BitmapShader from '../../../../android/graphics/BitmapShader';
import Drawable from '../../../../android/graphics/drawable/Drawable';
import PaintDrawable from '../../../../android/graphics/drawable/PaintDrawable';
import { ScaleType } from '../../../../android/widget/ImageView/ScaleType';
import Shape from '../../../../android/graphics/drawable/shapes/Shape';
import Canvas from '../../../../android/graphics/Canvas';
import Paint from '../../../../android/graphics/Paint';
import Class from '../../../../java/lang/Class';
import Matrix from '../../../../android/graphics/Matrix';
export default class ImageDrawable extends PaintDrawable {
    public static class: Class<ImageDrawable>;
    protected onDraw(param0: Shape, param1: Canvas, param2: Paint): void;
    public getCornerRadii(): number[];
    public getBitmapWidth(): number;
    public setCornerRadii(param0: number[]): void;
    public getBitmapHeight(): number;
    public static createImageDrawable(param0: Drawable, param1: ScaleType, param2: number[], param3: number, param4: number, param5: boolean): Drawable;
}
