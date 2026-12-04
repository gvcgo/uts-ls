import Class from '../../../../../java/lang/Class';
import ByteBuffer from '../../../../../java/nio/ByteBuffer';
export default class ByteBufferBean {
    public static class: Class<ByteBufferBean>;
    public array: number[];
    public position: number;
    public limit: number;
    public constructor();
    public byteBuffer(): ByteBuffer;
}
