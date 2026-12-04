import Http2Connection from '../../../../../../dc/squareup/okhttp3/internal/http2/Http2Connection';
import Class from '../../../../../../java/lang/Class';
import Http2Stream from '../../../../../../dc/squareup/okhttp3/internal/http2/Http2Stream';
export default class Listener {
    public static class: Class<Listener>;
    public static REFUSE_INCOMING_STREAMS: Listener;
    public constructor();
    public onStream(param0: Http2Stream): void;
    public onSettings(param0: Http2Connection): void;
}
