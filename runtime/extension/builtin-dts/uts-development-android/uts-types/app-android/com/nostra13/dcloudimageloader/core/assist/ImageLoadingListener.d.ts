import Bitmap from '../../../../../android/graphics/Bitmap';
import FailReason from '../../../../../com/nostra13/dcloudimageloader/core/assist/FailReason';
import View from '../../../../../android/view/View';
import Class from '../../../../../java/lang/Class';
export default interface ImageLoadingListener {
    onLoadingCancelled(param0: string, param1: View): void;
    onLoadingStarted(param0: string, param1: View): void;
    onLoadingComplete(param0: string, param1: View, param2: Bitmap): void;
    onLoadingFailed(param0: string, param1: View, param2: FailReason): void;
}
