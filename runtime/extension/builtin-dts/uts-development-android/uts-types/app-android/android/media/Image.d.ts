import Rect from '../../android/graphics/Rect';
import Class from '../../java/lang/Class';
import HardwareBuffer from '../../android/hardware/HardwareBuffer';
import Plane from '../../android/media/Image/Plane';
import AutoCloseable from '../../java/lang/AutoCloseable';
export default class Image implements AutoCloseable {
    public static class: Class<Image>;
    static Plane: typeof Plane;
    public constructor();
    public getHardwareBuffer(): HardwareBuffer;
    public getFormat(): number;
    public setCropRect(param0: Rect): void;
    public getWidth(): number;
    public getPlanes(): Plane[];
    public setTimestamp(param0: number): void;
    public getHeight(): number;
    public getTimestamp(): number;
    public getCropRect(): Rect;
    public close(): void;
}
