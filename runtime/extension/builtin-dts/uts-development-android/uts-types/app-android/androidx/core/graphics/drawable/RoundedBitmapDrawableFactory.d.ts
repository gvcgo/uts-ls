import Bitmap from '../../../../android/graphics/Bitmap';
import RoundedBitmapDrawable from '../../../../androidx/core/graphics/drawable/RoundedBitmapDrawable';
import Class from '../../../../java/lang/Class';
import Resources from '../../../../android/content/res/Resources';
import InputStream from '../../../../java/io/InputStream';
export default class RoundedBitmapDrawableFactory {
    public static class: Class<RoundedBitmapDrawableFactory>;
    public static create(param0: Resources, param1: InputStream): RoundedBitmapDrawable;
    public static create(param0: Resources, param1: string): RoundedBitmapDrawable;
    public static create(param0: Resources, param1: Bitmap): RoundedBitmapDrawable;
}
