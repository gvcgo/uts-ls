import Class from '../../../java/lang/Class';
export default class KeyRequest {
    public static class: Class<KeyRequest>;
    public static REQUEST_TYPE_NONE: number;
    public static REQUEST_TYPE_UPDATE: number;
    public static REQUEST_TYPE_RENEWAL: number;
    public static REQUEST_TYPE_INITIAL: number;
    public static REQUEST_TYPE_RELEASE: number;
    public constructor();
    public getDefaultUrl(): string;
    public getData(): number[];
    public getRequestType(): number;
}
