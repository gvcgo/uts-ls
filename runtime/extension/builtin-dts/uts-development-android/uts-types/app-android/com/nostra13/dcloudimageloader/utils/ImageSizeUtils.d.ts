import ImageSize from '../../../../com/nostra13/dcloudimageloader/core/assist/ImageSize';
import ImageAware from '../../../../com/nostra13/dcloudimageloader/core/imageaware/ImageAware';
import Class from '../../../../java/lang/Class';
import ViewScaleType from '../../../../com/nostra13/dcloudimageloader/core/assist/ViewScaleType';
export default class ImageSizeUtils {
    public static class: Class<ImageSizeUtils>;
    public static defineTargetSizeForView(param0: ImageAware, param1: ImageSize): ImageSize;
    public static computeImageScale(param0: ImageSize, param1: ImageSize, param2: ViewScaleType, param3: boolean): number;
    public static computeImageSampleSize(param0: ImageSize, param1: ImageSize, param2: ViewScaleType, param3: boolean): number;
    public static computeMinImageSampleSize(param0: ImageSize): number;
}
