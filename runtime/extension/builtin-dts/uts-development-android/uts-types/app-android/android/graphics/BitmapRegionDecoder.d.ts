import Rect from '../../android/graphics/Rect';
import ParcelFileDescriptor from '../../android/os/ParcelFileDescriptor';
import Bitmap from '../../android/graphics/Bitmap';
import FileDescriptor from '../../java/io/FileDescriptor';
import Class from '../../java/lang/Class';
import Options from '../../android/graphics/BitmapFactory/Options';
import InputStream from '../../java/io/InputStream';
export default class BitmapRegionDecoder {
    public static class: Class<BitmapRegionDecoder>;
    public getWidth(): number;
    public recycle(): void;
    protected finalize(): void;
    public getHeight(): number;
    public isRecycled(): boolean;
    public decodeRegion(param0: Rect, param1: Options): Bitmap;
    public static newInstance(param0: number[], param1: number, param2: number, param3: boolean): BitmapRegionDecoder;
    public static newInstance(param0: InputStream): BitmapRegionDecoder;
    public static newInstance(param0: FileDescriptor, param1: boolean): BitmapRegionDecoder;
    public static newInstance(param0: string): BitmapRegionDecoder;
    public static newInstance(param0: number[], param1: number, param2: number): BitmapRegionDecoder;
    public static newInstance(param0: string, param1: boolean): BitmapRegionDecoder;
    public static newInstance(param0: InputStream, param1: boolean): BitmapRegionDecoder;
    public static newInstance(param0: ParcelFileDescriptor): BitmapRegionDecoder;
}
