import Bitmap from '../../../../../android/graphics/Bitmap';
import View from '../../../../../android/view/View';
import Class from '../../../../../java/lang/Class';
import Drawable from '../../../../../android/graphics/drawable/Drawable';
import ViewScaleType from '../../../../../com/nostra13/dcloudimageloader/core/assist/ViewScaleType';
export default interface ImageAware {
    getWidth(): number;
    isCollected(): boolean;
    setImageBitmap(param0: Bitmap): boolean;
    setImageDrawable(param0: Drawable): boolean;
    getId(): number;
    getWrappedView(): View;
    getHeight(): number;
    getScaleType(): ViewScaleType;
}
