import ImageLoaderEngine from '../../../../com/nostra13/dcloudimageloader/core/ImageLoaderEngine';
import Bitmap from '../../../../android/graphics/Bitmap';
import Handler from '../../../../android/os/Handler';
import Class from '../../../../java/lang/Class';
import ImageLoadingInfo from '../../../../com/nostra13/dcloudimageloader/core/ImageLoadingInfo';
import Runnable from '../../../../java/lang/Runnable';
export default class ProcessAndDisplayImageTask implements Runnable {
    public static class: Class<ProcessAndDisplayImageTask>;
    public constructor(param0: ImageLoaderEngine, param1: Bitmap, param2: ImageLoadingInfo, param3: Handler);
    public run(): void;
}
