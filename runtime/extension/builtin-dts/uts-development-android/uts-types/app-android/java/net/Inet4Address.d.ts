import InetAddress from '../../java/net/InetAddress';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class Inet4Address extends InetAddress {
    public static class: Class<Inet4Address>;
    public constructor();
    public isLinkLocalAddress(): boolean;
    public isMulticastAddress(): boolean;
    public isMCGlobal(): boolean;
    public equals(param0: Object): boolean;
    public isMCSiteLocal(): boolean;
    public isAnyLocalAddress(): boolean;
    public getHostAddress(): string;
    public isSiteLocalAddress(): boolean;
    public isMCOrgLocal(): boolean;
    public getAddress(): number[];
    public isLoopbackAddress(): boolean;
    public isMCNodeLocal(): boolean;
    public isMCLinkLocal(): boolean;
    public hashCode(): number;
}
