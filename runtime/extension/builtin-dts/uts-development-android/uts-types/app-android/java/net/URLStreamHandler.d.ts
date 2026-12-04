import InetAddress from '../../java/net/InetAddress';
import Proxy from '../../java/net/Proxy';
import URLConnection from '../../java/net/URLConnection';
import URL from '../../java/net/URL';
import Class from '../../java/lang/Class';
export default class URLStreamHandler {
    public static class: Class<URLStreamHandler>;
    public constructor();
    protected openConnection(param0: URL): URLConnection;
    protected hashCode(param0: URL): number;
    protected toExternalForm(param0: URL): string;
    protected sameFile(param0: URL, param1: URL): boolean;
    protected openConnection(param0: URL, param1: Proxy): URLConnection;
    protected setURL(param0: URL, param1: string, param2: string, param3: number, param4: string, param5: string, param6: string, param7: string, param8: string): void;
    protected equals(param0: URL, param1: URL): boolean;
    protected getHostAddress(param0: URL): InetAddress;
    protected getDefaultPort(): number;
    protected parseURL(param0: URL, param1: string, param2: number, param3: number): void;
    protected hostsEqual(param0: URL, param1: URL): boolean;
    protected setURL(param0: URL, param1: string, param2: string, param3: number, param4: string, param5: string): void;
}
