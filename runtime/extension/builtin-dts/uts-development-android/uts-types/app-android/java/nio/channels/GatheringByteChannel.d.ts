import WritableByteChannel from '../../../java/nio/channels/WritableByteChannel';
import Class from '../../../java/lang/Class';
import ByteBuffer from '../../../java/nio/ByteBuffer';
export default interface GatheringByteChannel extends WritableByteChannel {
    write(param0: ByteBuffer[]): number;
    write(param0: ByteBuffer[], param1: number, param2: number): number;
}
