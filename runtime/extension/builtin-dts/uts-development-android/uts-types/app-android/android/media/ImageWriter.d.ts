import OnImageReleasedListener from '../../android/media/ImageWriter/OnImageReleasedListener';
import Image from '../../android/media/Image';
import Surface from '../../android/view/Surface';
import Handler from '../../android/os/Handler';
import Class from '../../java/lang/Class';
import AutoCloseable from '../../java/lang/AutoCloseable';
export default class ImageWriter implements AutoCloseable {
    public static class: Class<ImageWriter>;
    static OnImageReleasedListener: typeof OnImageReleasedListener;
    public constructor();
    public getFormat(): number;
    public setOnImageReleasedListener(param0: OnImageReleasedListener, param1: Handler): void;
    protected finalize(): void;
    public getMaxImages(): number;
    public dequeueInputImage(): Image;
    public close(): void;
    public queueInputImage(param0: Image): void;
    public static newInstance(param0: Surface, param1: number, param2: number): ImageWriter;
    public static newInstance(param0: Surface, param1: number): ImageWriter;
}
