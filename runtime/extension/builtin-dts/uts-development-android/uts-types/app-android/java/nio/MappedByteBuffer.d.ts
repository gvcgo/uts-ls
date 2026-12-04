import Class from '../../java/lang/Class';
import ByteBuffer from '../../java/nio/ByteBuffer';
export default class MappedByteBuffer extends ByteBuffer {
    public static class: Class<MappedByteBuffer>;
    public constructor();
    public force(): MappedByteBuffer;
    public isLoaded(): boolean;
    public load(): MappedByteBuffer;
}
