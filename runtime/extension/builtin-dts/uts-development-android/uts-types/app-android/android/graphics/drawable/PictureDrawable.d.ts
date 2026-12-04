import ColorFilter from '../../../android/graphics/ColorFilter';
import Picture from '../../../android/graphics/Picture';
import { Mode } from '../../../android/graphics/PorterDuff/Mode';
import Canvas from '../../../android/graphics/Canvas';
import Class from '../../../java/lang/Class';
import Drawable from '../../../android/graphics/drawable/Drawable';
export default class PictureDrawable extends Drawable {
    public static class: Class<PictureDrawable>;
    public constructor(param0: Picture);
    public getIntrinsicWidth(): number;
    public getOpacity(): number;
    public getPicture(): Picture;
    public setColorFilter(param0: ColorFilter): void;
    public setColorFilter(param0: number, param1: Mode): void;
    public setPicture(param0: Picture): void;
    public draw(param0: Canvas): void;
    public getIntrinsicHeight(): number;
    public setAlpha(param0: number): void;
}
