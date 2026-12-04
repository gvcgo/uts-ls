import Buffer from '../../../../../dc/squareup/okio/Buffer';
import UnsafeCursor from '../../../../../dc/squareup/okio/Buffer/UnsafeCursor';
import BufferedSource from '../../../../../dc/squareup/okio/BufferedSource';
import FrameCallback from '../../../../../dc/squareup/okhttp3/internal/ws/WebSocketReader/FrameCallback';
import Class from '../../../../../java/lang/Class';
export default class WebSocketReader {
    public static class: Class<WebSocketReader>;
    public frameLength: number;
    public source: BufferedSource;
    public isFinalFrame: boolean;
    public closed: boolean;
    public isControlFrame: boolean;
    public frameCallback: FrameCallback;
    public opcode: number;
    public isClient: boolean;
    static FrameCallback: typeof FrameCallback;
    public constructor(param0: boolean, param1: BufferedSource, param2: FrameCallback);
    public processNextFrame(): void;
}
