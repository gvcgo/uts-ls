import Class from '../../../java/lang/Class';
import ByteBuffer from '../../../java/nio/ByteBuffer';
import Channel from '../../../java/nio/channels/Channel';
export default interface WritableByteChannel extends Channel {
    write(param0: ByteBuffer): number;
}
