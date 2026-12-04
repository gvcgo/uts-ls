import Class from '../../../java/lang/Class';
import ByteBuffer from '../../../java/nio/ByteBuffer';
import Channel from '../../../java/nio/channels/Channel';
export default interface ReadableByteChannel extends Channel {
    read(param0: ByteBuffer): number;
}
