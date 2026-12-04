import Bitmap from '../../../../../android/graphics/Bitmap';
import BitmapDisplayer from '../../../../../com/nostra13/dcloudimageloader/core/display/BitmapDisplayer';
import ImageAware from '../../../../../com/nostra13/dcloudimageloader/core/imageaware/ImageAware';
import { LoadedFrom } from '../../../../../com/nostra13/dcloudimageloader/core/assist/LoadedFrom';
import Class from '../../../../../java/lang/Class';
export default class SimpleBitmapDisplayer implements BitmapDisplayer {
    public static class: Class<SimpleBitmapDisplayer>;
    public constructor();
    public display(param0: Bitmap, param1: ImageAware, param2: LoadedFrom): Bitmap;
}
