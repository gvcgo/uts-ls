import Bitmap from '../../../../../android/graphics/Bitmap';
import View from '../../../../../android/view/View';
import Class from '../../../../../java/lang/Class';
import SimpleImageLoadingListener from '../../../../../com/nostra13/dcloudimageloader/core/assist/SimpleImageLoadingListener';
export default class SyncImageLoadingListener extends SimpleImageLoadingListener {
    public static class: Class<SyncImageLoadingListener>;
    public constructor();
    public getLoadedBitmap(): Bitmap;
    public onLoadingComplete(param0: string, param1: View, param2: Bitmap): void;
}
