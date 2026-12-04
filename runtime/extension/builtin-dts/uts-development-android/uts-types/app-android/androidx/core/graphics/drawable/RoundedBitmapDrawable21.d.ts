import Rect from '../../../../android/graphics/Rect';
import Outline from '../../../../android/graphics/Outline';
import Bitmap from '../../../../android/graphics/Bitmap';
import Class from '../../../../java/lang/Class';
import RoundedBitmapDrawable from '../../../../androidx/core/graphics/drawable/RoundedBitmapDrawable';
import Resources from '../../../../android/content/res/Resources';
export default class RoundedBitmapDrawable21 extends RoundedBitmapDrawable {
    public static class: Class<RoundedBitmapDrawable21>;
    protected constructor(param0: Resources, param1: Bitmap);
    public gravityCompatApply(param0: number, param1: number, param2: number, param3: Rect, param4: Rect): void;
    public hasMipMap(): boolean;
    public getOutline(param0: Outline): void;
    public setMipMap(param0: boolean): void;
}
