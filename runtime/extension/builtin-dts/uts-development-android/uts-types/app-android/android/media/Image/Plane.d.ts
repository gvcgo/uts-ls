import Class from '../../../java/lang/Class';
import ByteBuffer from '../../../java/nio/ByteBuffer';
export default class Plane {
    public static class: Class<Plane>;
    public constructor();
    public getBuffer(): ByteBuffer;
    public getRowStride(): number;
    public getPixelStride(): number;
}
