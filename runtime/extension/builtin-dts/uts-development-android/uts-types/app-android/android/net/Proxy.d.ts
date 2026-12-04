import Context from '../../android/content/Context';
import Class from '../../java/lang/Class';
export default class Proxy {
    public static class: Class<Proxy>;
    public static PROXY_CHANGE_ACTION: string;
    public constructor();
    public static getDefaultPort(): number;
    public static getDefaultHost(): string;
    public static getPort(param0: Context): number;
    public static getHost(param0: Context): string;
}
