import Throwable from '../../../../java/lang/Throwable';
import ImageLoaderEngine from '../../../../com/nostra13/dcloudimageloader/core/ImageLoaderEngine';
import ImageDownloader from '../../../../com/nostra13/dcloudimageloader/core/download/ImageDownloader';
import { LoadedFrom } from '../../../../com/nostra13/dcloudimageloader/core/assist/LoadedFrom';
import ImageLoaderConfiguration from '../../../../com/nostra13/dcloudimageloader/core/ImageLoaderConfiguration';
import ImageLoadingListener from '../../../../com/nostra13/dcloudimageloader/core/assist/ImageLoadingListener';
import ImageLoadingInfo from '../../../../com/nostra13/dcloudimageloader/core/ImageLoadingInfo';
import Runnable from '../../../../java/lang/Runnable';
import File from '../../../../java/io/File';
import ImageSize from '../../../../com/nostra13/dcloudimageloader/core/assist/ImageSize';
import Bitmap from '../../../../android/graphics/Bitmap';
import Handler from '../../../../android/os/Handler';
import ImageDecoder from '../../../../com/nostra13/dcloudimageloader/core/decode/ImageDecoder';
import Object from '../../../../java/lang/Object';
import ImageAware from '../../../../com/nostra13/dcloudimageloader/core/imageaware/ImageAware';
import Class from '../../../../java/lang/Class';
import DisplayImageOptions from '../../../../com/nostra13/dcloudimageloader/core/DisplayImageOptions';
import { FailType } from '../../../../com/nostra13/dcloudimageloader/core/assist/FailReason/FailType';
export default class LoadAndDisplayImageTask implements Runnable {
    public static class: Class<LoadAndDisplayImageTask>;
    public uri: string;
    public imageAware: ImageAware;
    public options: DisplayImageOptions;
    public listener: ImageLoadingListener;
    public constructor(param0: ImageLoaderEngine, param1: ImageLoadingInfo, param2: Handler);
    public run(): void;
    public getLoadingUri(): string;
}
