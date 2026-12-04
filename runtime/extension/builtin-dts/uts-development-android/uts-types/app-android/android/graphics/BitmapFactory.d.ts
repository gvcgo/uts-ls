import Rect from '../../android/graphics/Rect';
import TypedValue from '../../android/util/TypedValue';
import Bitmap from '../../android/graphics/Bitmap';
import FileDescriptor from '../../java/io/FileDescriptor';
import Class from '../../java/lang/Class';
import Options from '../../android/graphics/BitmapFactory/Options';
import InputStream from '../../java/io/InputStream';
import Resources from '../../android/content/res/Resources';
export default class BitmapFactory {
    public static class: Class<BitmapFactory>;
    static Options: typeof Options;
    public constructor();
    public static decodeByteArray(param0: number[], param1: number, param2: number): Bitmap;
    public static decodeStream(param0: InputStream, param1: Rect, param2: Options): Bitmap;
    public static decodeByteArray(param0: number[], param1: number, param2: number, param3: Options): Bitmap;
    public static decodeResource(param0: Resources, param1: number, param2: Options): Bitmap;
    public static decodeFile(param0: string): Bitmap;
    public static decodeFileDescriptor(param0: FileDescriptor, param1: Rect, param2: Options): Bitmap;
    public static decodeFileDescriptor(param0: FileDescriptor): Bitmap;
    public static decodeResourceStream(param0: Resources, param1: TypedValue, param2: InputStream, param3: Rect, param4: Options): Bitmap;
    public static decodeStream(param0: InputStream): Bitmap;
    public static decodeFile(param0: string, param1: Options): Bitmap;
    public static decodeResource(param0: Resources, param1: number): Bitmap;
}
