import Bitmap from '../../../../../android/graphics/Bitmap';
import BitmapDisplayer from '../../../../../com/nostra13/dcloudimageloader/core/display/BitmapDisplayer';
import View from '../../../../../android/view/View';
import ImageAware from '../../../../../com/nostra13/dcloudimageloader/core/imageaware/ImageAware';
import { LoadedFrom } from '../../../../../com/nostra13/dcloudimageloader/core/assist/LoadedFrom';
import Class from '../../../../../java/lang/Class';
export default class FadeInBitmapDisplayer implements BitmapDisplayer {
    public static class: Class<FadeInBitmapDisplayer>;
    public constructor(param0: number);
    public constructor(param0: number, param1: boolean, param2: boolean, param3: boolean);
    public display(param0: Bitmap, param1: ImageAware, param2: LoadedFrom): Bitmap;
    public static animate(param0: View, param1: number): void;
}
