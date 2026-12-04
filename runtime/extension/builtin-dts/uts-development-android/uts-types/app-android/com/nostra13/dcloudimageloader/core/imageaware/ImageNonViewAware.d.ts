import ImageSize from '../../../../../com/nostra13/dcloudimageloader/core/assist/ImageSize';
import Bitmap from '../../../../../android/graphics/Bitmap';
import View from '../../../../../android/view/View';
import Class from '../../../../../java/lang/Class';
import ImageAware from '../../../../../com/nostra13/dcloudimageloader/core/imageaware/ImageAware';
import Drawable from '../../../../../android/graphics/drawable/Drawable';
import ViewScaleType from '../../../../../com/nostra13/dcloudimageloader/core/assist/ViewScaleType';
export default class ImageNonViewAware implements ImageAware {
    public static class: Class<ImageNonViewAware>;
    protected scaleType: ViewScaleType;
    protected imageSize: ImageSize;
    public constructor(param0: ImageSize, param1: ViewScaleType);
    public getWidth(): number;
    public isCollected(): boolean;
    public setImageBitmap(param0: Bitmap): boolean;
    public setImageDrawable(param0: Drawable): boolean;
    public getId(): number;
    public getWrappedView(): View;
    public getHeight(): number;
    public getScaleType(): ViewScaleType;
}
