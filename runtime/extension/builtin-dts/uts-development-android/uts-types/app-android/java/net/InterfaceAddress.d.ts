import InetAddress from '../../java/net/InetAddress';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class InterfaceAddress {
    public static class: Class<InterfaceAddress>;
    public constructor();
    public getNetworkPrefixLength(): number;
    public toString(): string;
    public getBroadcast(): InetAddress;
    public equals(param0: Object): boolean;
    public getAddress(): InetAddress;
    public hashCode(): number;
}
