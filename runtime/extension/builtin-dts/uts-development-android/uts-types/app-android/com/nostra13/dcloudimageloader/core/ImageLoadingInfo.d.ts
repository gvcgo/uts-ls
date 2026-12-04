import ImageSize from '../../../../com/nostra13/dcloudimageloader/core/assist/ImageSize';
import ReentrantLock from '../../../../java/util/concurrent/locks/ReentrantLock';
import ImageAware from '../../../../com/nostra13/dcloudimageloader/core/imageaware/ImageAware';
import Class from '../../../../java/lang/Class';
import ImageLoadingListener from '../../../../com/nostra13/dcloudimageloader/core/assist/ImageLoadingListener';
import DisplayImageOptions from '../../../../com/nostra13/dcloudimageloader/core/DisplayImageOptions';
export default class ImageLoadingInfo {
    public static class: Class<ImageLoadingInfo>;
    public uri: string;
    public imageAware: ImageAware;
    public loadFromUriLock: ReentrantLock;
    public targetSize: ImageSize;
    public options: DisplayImageOptions;
    public listener: ImageLoadingListener;
    public memoryCacheKey: string;
    public constructor(param0: string, param1: ImageAware, param2: ImageSize, param3: string, param4: DisplayImageOptions, param5: ImageLoadingListener, param6: ReentrantLock);
}
