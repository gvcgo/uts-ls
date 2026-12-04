import ReadableByteChannel from '../../../java/nio/channels/ReadableByteChannel';
import Class from '../../../java/lang/Class';
import ByteBuffer from '../../../java/nio/ByteBuffer';
export default interface ScatteringByteChannel extends ReadableByteChannel {
    read(param0: ByteBuffer[], param1: number, param2: number): number;
    read(param0: ByteBuffer[]): number;
}
