import Bitmap from '../../android/graphics/Bitmap';
import CancellationSignal from '../../android/os/CancellationSignal';
import Class from '../../java/lang/Class';
import File from '../../java/io/File';
import Size from '../../android/util/Size';
export default class ThumbnailUtils {
    public static class: Class<ThumbnailUtils>;
    public static OPTIONS_RECYCLE_INPUT: number;
    public constructor();
    public static createImageThumbnail(param0: string, param1: number): Bitmap;
    public static createAudioThumbnail(param0: File, param1: Size, param2: CancellationSignal): Bitmap;
    public static extractThumbnail(param0: Bitmap, param1: number, param2: number): Bitmap;
    public static createVideoThumbnail(param0: string, param1: number): Bitmap;
    public static createVideoThumbnail(param0: File, param1: Size, param2: CancellationSignal): Bitmap;
    public static createAudioThumbnail(param0: string, param1: number): Bitmap;
    public static extractThumbnail(param0: Bitmap, param1: number, param2: number, param3: number): Bitmap;
    public static createImageThumbnail(param0: File, param1: Size, param2: CancellationSignal): Bitmap;
}
