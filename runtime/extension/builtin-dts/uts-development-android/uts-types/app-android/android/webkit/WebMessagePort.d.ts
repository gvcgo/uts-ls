import WebMessage from '../../android/webkit/WebMessage';
import WebMessageCallback from '../../android/webkit/WebMessagePort/WebMessageCallback';
import Handler from '../../android/os/Handler';
import Class from '../../java/lang/Class';
export default class WebMessagePort {
    public static class: Class<WebMessagePort>;
    static WebMessageCallback: typeof WebMessageCallback;
    public constructor();
    public setWebMessageCallback(param0: WebMessageCallback): void;
    public close(): void;
    public setWebMessageCallback(param0: WebMessageCallback, param1: Handler): void;
    public postMessage(param0: WebMessage): void;
}
