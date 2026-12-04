import WebMessage from '../../../android/webkit/WebMessage';
import Class from '../../../java/lang/Class';
import WebMessagePort from '../../../android/webkit/WebMessagePort';
export default class WebMessageCallback {
    public static class: Class<WebMessageCallback>;
    public constructor();
    public onMessage(param0: WebMessagePort, param1: WebMessage): void;
}
