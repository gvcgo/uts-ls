import ExifInfo from '../../../../../../com/nostra13/dcloudimageloader/core/decode/BaseImageDecoder/ExifInfo';
import ImageSize from '../../../../../../com/nostra13/dcloudimageloader/core/assist/ImageSize';
import Class from '../../../../../../java/lang/Class';
export default class ImageFileInfo {
    public static class: Class<ImageFileInfo>;
    public exif: ExifInfo;
    public imageSize: ImageSize;
    protected constructor(param0: ImageSize, param1: ExifInfo);
}
