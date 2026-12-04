import ImageLoaderEngine from '../../../../com/nostra13/dcloudimageloader/core/ImageLoaderEngine';
import BitmapDisplayer from '../../../../com/nostra13/dcloudimageloader/core/display/BitmapDisplayer';
import { LoadedFrom } from '../../../../com/nostra13/dcloudimageloader/core/assist/LoadedFrom';
import ImageLoadingListener from '../../../../com/nostra13/dcloudimageloader/core/assist/ImageLoadingListener';
import ImageLoadingInfo from '../../../../com/nostra13/dcloudimageloader/core/ImageLoadingInfo';
import Runnable from '../../../../java/lang/Runnable';
import Bitmap from '../../../../android/graphics/Bitmap';
import ImageAware from '../../../../com/nostra13/dcloudimageloader/core/imageaware/ImageAware';
import Class from '../../../../java/lang/Class';
export default class DisplayBitmapTask implements Runnable {
    public static class: Class<DisplayBitmapTask>;
    public constructor(param0: Bitmap, param1: ImageLoadingInfo, param2: ImageLoaderEngine, param3: LoadedFrom);
    public run(): void;
    public setLoggingEnabled(param0: boolean): void;
}
