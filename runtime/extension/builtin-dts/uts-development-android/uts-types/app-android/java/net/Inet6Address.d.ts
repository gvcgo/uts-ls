import InetAddress from '../../java/net/InetAddress';
import NetworkInterface from '../../java/net/NetworkInterface';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class Inet6Address extends InetAddress {
    public static class: Class<Inet6Address>;
    public constructor();
    public isLinkLocalAddress(): boolean;
    public isMulticastAddress(): boolean;
    public isMCGlobal(): boolean;
    public equals(param0: Object): boolean;
    public isMCSiteLocal(): boolean;
    public isIPv4CompatibleAddress(): boolean;
    public isAnyLocalAddress(): boolean;
    public getHostAddress(): string;
    public getScopeId(): number;
    public isSiteLocalAddress(): boolean;
    public getScopedInterface(): NetworkInterface;
    public isMCOrgLocal(): boolean;
    public getAddress(): number[];
    public isLoopbackAddress(): boolean;
    public isMCNodeLocal(): boolean;
    public isMCLinkLocal(): boolean;
    public hashCode(): number;
    public static getByAddress(param0: string, param1: number[], param2: NetworkInterface): Inet6Address;
    public static getByAddress(param0: string, param1: number[], param2: number): Inet6Address;
}
