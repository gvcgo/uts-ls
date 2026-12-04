import Rect from '../../../../../android/graphics/Rect';
import ImageViewAware from '../../../../../com/nostra13/dcloudimageloader/core/imageaware/ImageViewAware';
import Bitmap from '../../../../../android/graphics/Bitmap';
import BitmapDisplayer from '../../../../../com/nostra13/dcloudimageloader/core/display/BitmapDisplayer';
import ImageAware from '../../../../../com/nostra13/dcloudimageloader/core/imageaware/ImageAware';
import { LoadedFrom } from '../../../../../com/nostra13/dcloudimageloader/core/assist/LoadedFrom';
import Class from '../../../../../java/lang/Class';
export default class RoundedBitmapDisplayer implements BitmapDisplayer {
    public static class: Class<RoundedBitmapDisplayer>;
    public constructor(param0: number);
    public display(param0: Bitmap, param1: ImageAware, param2: LoadedFrom): Bitmap;
    public static roundCorners(param0: Bitmap, param1: ImageViewAware, param2: number): Bitmap;
}
