import Class from '../../java/lang/Class';
import WebMessagePort from '../../android/webkit/WebMessagePort';
export default class WebMessage {
    public static class: Class<WebMessage>;
    public constructor(param0: string, param1: WebMessagePort[]);
    public constructor(param0: string);
    public getPorts(): WebMessagePort[];
    public getData(): string;
}
