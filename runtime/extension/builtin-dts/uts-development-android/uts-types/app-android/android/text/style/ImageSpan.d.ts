import Context from '../../../android/content/Context';
import Bitmap from '../../../android/graphics/Bitmap';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import DynamicDrawableSpan from '../../../android/text/style/DynamicDrawableSpan';
import Drawable from '../../../android/graphics/drawable/Drawable';
export default class ImageSpan extends DynamicDrawableSpan {
    public static class: Class<ImageSpan>;
    public constructor(param0: Drawable);
    public constructor(param0: Drawable, param1: string);
    public constructor(param0: Context, param1: Bitmap, param2: number);
    public constructor(param0: Context, param1: Bitmap);
    public constructor(param0: Context, param1: number);
    public constructor(param0: Drawable, param1: number);
    public constructor(param0: Context, param1: Uri, param2: number);
    public constructor(param0: Bitmap);
    public constructor(param0: Context, param1: Uri);
    public constructor(param0: Drawable, param1: string, param2: number);
    public constructor(param0: Bitmap, param1: number);
    public constructor(param0: Context, param1: number, param2: number);
    public getSource(): string;
    public getDrawable(): Drawable;
}
