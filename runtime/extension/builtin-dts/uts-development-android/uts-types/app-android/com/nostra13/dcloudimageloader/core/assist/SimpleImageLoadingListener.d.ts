import Bitmap from '../../../../../android/graphics/Bitmap';
import FailReason from '../../../../../com/nostra13/dcloudimageloader/core/assist/FailReason';
import View from '../../../../../android/view/View';
import Class from '../../../../../java/lang/Class';
import ImageLoadingListener from '../../../../../com/nostra13/dcloudimageloader/core/assist/ImageLoadingListener';
export default class SimpleImageLoadingListener implements ImageLoadingListener {
    public static class: Class<SimpleImageLoadingListener>;
    public constructor();
    public onLoadingCancelled(param0: string, param1: View): void;
    public onLoadingStarted(param0: string, param1: View): void;
    public onLoadingComplete(param0: string, param1: View, param2: Bitmap): void;
    public onLoadingFailed(param0: string, param1: View, param2: FailReason): void;
}
