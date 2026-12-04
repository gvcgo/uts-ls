import ByteString from '../../../../../dc/squareup/okio/ByteString';
import FrameSink from '../../../../../dc/squareup/okhttp3/internal/ws/WebSocketWriter/FrameSink';
import Sink from '../../../../../dc/squareup/okio/Sink';
import Random from '../../../../../java/util/Random';
import BufferedSink from '../../../../../dc/squareup/okio/BufferedSink';
import Buffer from '../../../../../dc/squareup/okio/Buffer';
import UnsafeCursor from '../../../../../dc/squareup/okio/Buffer/UnsafeCursor';
import Class from '../../../../../java/lang/Class';
export default class WebSocketWriter {
    public static class: Class<WebSocketWriter>;
    public activeWriter: boolean;
    public sink: BufferedSink;
    public writerClosed: boolean;
    public buffer: Buffer;
    public frameSink: FrameSink;
    public random: Random;
    public sinkBuffer: Buffer;
    public isClient: boolean;
    public constructor(param0: boolean, param1: BufferedSink, param2: Random);
    public writeClose(param0: number, param1: ByteString): void;
    public writePing(param0: ByteString): void;
    public writePong(param0: ByteString): void;
    public newMessageSink(param0: number, param1: number): Sink;
    public writeMessageFrame(param0: number, param1: number, param2: boolean, param3: boolean): void;
}
