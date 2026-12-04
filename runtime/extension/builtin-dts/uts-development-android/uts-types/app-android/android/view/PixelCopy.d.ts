import Rect from '../../android/graphics/Rect';
import SurfaceView from '../../android/view/SurfaceView';
import Surface from '../../android/view/Surface';
import Bitmap from '../../android/graphics/Bitmap';
import Handler from '../../android/os/Handler';
import OnPixelCopyFinishedListener from '../../android/view/PixelCopy/OnPixelCopyFinishedListener';
import Class from '../../java/lang/Class';
import Window from '../../android/view/Window';
export default class PixelCopy {
    public static class: Class<PixelCopy>;
    public static ERROR_TIMEOUT: number;
    public static SUCCESS: number;
    public static ERROR_SOURCE_INVALID: number;
    public static ERROR_UNKNOWN: number;
    public static ERROR_DESTINATION_INVALID: number;
    public static ERROR_SOURCE_NO_DATA: number;
    static OnPixelCopyFinishedListener: typeof OnPixelCopyFinishedListener;
    public static request(param0: SurfaceView, param1: Rect, param2: Bitmap, param3: OnPixelCopyFinishedListener, param4: Handler): void;
    public static request(param0: Surface, param1: Bitmap, param2: OnPixelCopyFinishedListener, param3: Handler): void;
    public static request(param0: Window, param1: Bitmap, param2: OnPixelCopyFinishedListener, param3: Handler): void;
    public static request(param0: Surface, param1: Rect, param2: Bitmap, param3: OnPixelCopyFinishedListener, param4: Handler): void;
    public static request(param0: SurfaceView, param1: Bitmap, param2: OnPixelCopyFinishedListener, param3: Handler): void;
    public static request(param0: Window, param1: Rect, param2: Bitmap, param3: OnPixelCopyFinishedListener, param4: Handler): void;
}
