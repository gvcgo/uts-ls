import Context from '../../../../android/content/Context';
import Bitmap from '../../../../android/graphics/Bitmap';
import View from '../../../../android/view/View';
import Class from '../../../../java/lang/Class';
import OnImageSavedCallback from '../../../../com/taobao/weex/utils/WXViewToImageUtil/OnImageSavedCallback';
export default class WXViewToImageUtil {
    public static class: Class<WXViewToImageUtil>;
    public static mBackgroundColor: number;
    static OnImageSavedCallback: typeof OnImageSavedCallback;
    public constructor();
    public static saveBitmapToGallery(param0: Context, param1: Bitmap, param2: OnImageSavedCallback): string;
    public static getBitmapFromImageView(param0: View, param1: number): Bitmap;
    public static generateImage(param0: View, param1: number, param2: number, param3: OnImageSavedCallback): void;
}
