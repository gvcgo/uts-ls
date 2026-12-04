import OutputStream from '../../../java/io/OutputStream';
import AutoCloseable from '../../../java/lang/AutoCloseable';
import ByteBuffer from '../../../java/nio/ByteBuffer';
import Image from '../../../android/media/Image';
import CaptureResult from '../../../android/hardware/camera2/CaptureResult';
import Bitmap from '../../../android/graphics/Bitmap';
import CameraCharacteristics from '../../../android/hardware/camera2/CameraCharacteristics';
import Class from '../../../java/lang/Class';
import Location from '../../../android/location/Location';
import Size from '../../../android/util/Size';
import InputStream from '../../../java/io/InputStream';
export default class DngCreator implements AutoCloseable {
    public static class: Class<DngCreator>;
    public static MAX_THUMBNAIL_DIMENSION: number;
    public constructor(param0: CameraCharacteristics, param1: CaptureResult);
    public writeByteBuffer(param0: OutputStream, param1: Size, param2: ByteBuffer, param3: number): void;
    public setOrientation(param0: number): DngCreator;
    public writeImage(param0: OutputStream, param1: Image): void;
    protected finalize(): void;
    public setThumbnail(param0: Image): DngCreator;
    public writeInputStream(param0: OutputStream, param1: Size, param2: InputStream, param3: number): void;
    public setThumbnail(param0: Bitmap): DngCreator;
    public setDescription(param0: string): DngCreator;
    public close(): void;
    public setLocation(param0: Location): DngCreator;
}
