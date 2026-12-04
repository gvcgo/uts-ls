import Image from '../../android/media/Image';
import Surface from '../../android/view/Surface';
import Handler from '../../android/os/Handler';
import Class from '../../java/lang/Class';
import OnImageAvailableListener from '../../android/media/ImageReader/OnImageAvailableListener';
import AutoCloseable from '../../java/lang/AutoCloseable';
export default class ImageReader implements AutoCloseable {
    public static class: Class<ImageReader>;
    static OnImageAvailableListener: typeof OnImageAvailableListener;
    public constructor();
    public setOnImageAvailableListener(param0: OnImageAvailableListener, param1: Handler): void;
    public getWidth(): number;
    public getImageFormat(): number;
    public acquireLatestImage(): Image;
    public close(): void;
    public getSurface(): Surface;
    protected finalize(): void;
    public getMaxImages(): number;
    public discardFreeBuffers(): void;
    public getHeight(): number;
    public acquireNextImage(): Image;
    public static newInstance(param0: number, param1: number, param2: number, param3: number, param4: number): ImageReader;
    public static newInstance(param0: number, param1: number, param2: number, param3: number): ImageReader;
}
