import ByteChannel from '../../../java/nio/channels/ByteChannel';
import Class from '../../../java/lang/Class';
import ByteBuffer from '../../../java/nio/ByteBuffer';
export default interface SeekableByteChannel extends ByteChannel {
    truncate(param0: number): SeekableByteChannel;
    position(): number;
    size(): number;
    read(param0: ByteBuffer): number;
    write(param0: ByteBuffer): number;
    position(param0: number): SeekableByteChannel;
}
