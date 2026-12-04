import { ImageScaleType } from '../../../../../com/nostra13/dcloudimageloader/core/assist/ImageScaleType';
import ImageSize from '../../../../../com/nostra13/dcloudimageloader/core/assist/ImageSize';
import ImageDownloader from '../../../../../com/nostra13/dcloudimageloader/core/download/ImageDownloader';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import DisplayImageOptions from '../../../../../com/nostra13/dcloudimageloader/core/DisplayImageOptions';
import ViewScaleType from '../../../../../com/nostra13/dcloudimageloader/core/assist/ViewScaleType';
import Options from '../../../../../android/graphics/BitmapFactory/Options';
export default class ImageDecodingInfo {
    public static class: Class<ImageDecodingInfo>;
    public constructor(param0: string, param1: string, param2: ImageSize, param3: ViewScaleType, param4: ImageDownloader, param5: DisplayImageOptions);
    public getViewScaleType(): ViewScaleType;
    public getDownloader(): ImageDownloader;
    public getExtraForDownloader(): Object;
    public shouldConsiderExifParams(): boolean;
    public getImageUri(): string;
    public getImageScaleType(): ImageScaleType;
    public getImageKey(): string;
    public getTargetSize(): ImageSize;
    public getDecodingOptions(): Options;
}
