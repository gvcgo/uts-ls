import Reference from '../../../../../java/lang/ref/Reference';
import Bitmap from '../../../../../android/graphics/Bitmap';
import ImageView from '../../../../../android/widget/ImageView';
import View from '../../../../../android/view/View';
import Class from '../../../../../java/lang/Class';
import ImageAware from '../../../../../com/nostra13/dcloudimageloader/core/imageaware/ImageAware';
import Drawable from '../../../../../android/graphics/drawable/Drawable';
import ViewScaleType from '../../../../../com/nostra13/dcloudimageloader/core/assist/ViewScaleType';
export default class ImageViewAware implements ImageAware {
    public static class: Class<ImageViewAware>;
    protected imageViewRef: Reference<any>;
    protected checkActualViewSize: boolean;
    public constructor(param0: ImageView, param1: boolean);
    public constructor(param0: ImageView);
    public getWidth(): number;
    public getWrappedView(): ImageView;
    public isCollected(): boolean;
    public setImageBitmap(param0: Bitmap): boolean;
    public setImageDrawable(param0: Drawable): boolean;
    public getId(): number;
    public getWrappedView(): View;
    public getHeight(): number;
    public getScaleType(): ViewScaleType;
}
