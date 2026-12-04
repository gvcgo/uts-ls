import Class from '../../../java/lang/Class';
import HardwareBuffer from '../../../android/hardware/HardwareBuffer';
import ColorSpace from '../../../android/graphics/ColorSpace';
export default class ScreenshotResult {
    public static class: Class<ScreenshotResult>;
    public getHardwareBuffer(): HardwareBuffer;
    public getColorSpace(): ColorSpace;
    public getTimestamp(): number;
}
