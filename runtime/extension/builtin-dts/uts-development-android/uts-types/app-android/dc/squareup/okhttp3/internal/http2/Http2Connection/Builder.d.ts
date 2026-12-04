import Socket from '../../../../../../java/net/Socket';
import Listener from '../../../../../../dc/squareup/okhttp3/internal/http2/Http2Connection/Listener';
import BufferedSource from '../../../../../../dc/squareup/okio/BufferedSource';
import Http2Connection from '../../../../../../dc/squareup/okhttp3/internal/http2/Http2Connection';
import BufferedSink from '../../../../../../dc/squareup/okio/BufferedSink';
import PushObserver from '../../../../../../dc/squareup/okhttp3/internal/http2/PushObserver';
import Class from '../../../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public sink: BufferedSink;
    public pingIntervalMillis: number;
    public pushObserver: PushObserver;
    public hostname: string;
    public socket: Socket;
    public source: BufferedSource;
    public listener: Listener;
    public client: boolean;
    public constructor(param0: boolean);
    public pingIntervalMillis(param0: number): Builder;
    public socket(param0: Socket, param1: string, param2: BufferedSource, param3: BufferedSink): Builder;
    public pushObserver(param0: PushObserver): Builder;
    public listener(param0: Listener): Builder;
    public build(): Http2Connection;
    public socket(param0: Socket): Builder;
}
