import OutputStream from '../../../java/io/OutputStream';
import ReadableByteChannel from '../../../java/nio/channels/ReadableByteChannel';
import Reader from '../../../java/io/Reader';
import CharsetDecoder from '../../../java/nio/charset/CharsetDecoder';
import AsynchronousByteChannel from '../../../java/nio/channels/AsynchronousByteChannel';
import CharsetEncoder from '../../../java/nio/charset/CharsetEncoder';
import Writer from '../../../java/io/Writer';
import WritableByteChannel from '../../../java/nio/channels/WritableByteChannel';
import Class from '../../../java/lang/Class';
import InputStream from '../../../java/io/InputStream';
export default class Channels {
    public static class: Class<Channels>;
    public static newChannel(param0: InputStream): ReadableByteChannel;
    public static newOutputStream(param0: AsynchronousByteChannel): OutputStream;
    public static newWriter(param0: WritableByteChannel, param1: string): Writer;
    public static newOutputStream(param0: WritableByteChannel): OutputStream;
    public static newWriter(param0: WritableByteChannel, param1: CharsetEncoder, param2: number): Writer;
    public static newInputStream(param0: ReadableByteChannel): InputStream;
    public static newReader(param0: ReadableByteChannel, param1: CharsetDecoder, param2: number): Reader;
    public static newChannel(param0: OutputStream): WritableByteChannel;
    public static newInputStream(param0: AsynchronousByteChannel): InputStream;
    public static newReader(param0: ReadableByteChannel, param1: string): Reader;
}
