import Proxy from '../../../java/net/Proxy';
import Address from '../../../dc/squareup/okhttp3/Address';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import InetSocketAddress from '../../../java/net/InetSocketAddress';
export default class Route {
    public static class: Class<Route>;
    public inetSocketAddress: InetSocketAddress;
    public address: Address;
    public proxy: Proxy;
    public constructor(param0: Address, param1: Proxy, param2: InetSocketAddress);
    public proxy(): Proxy;
    public toString(): string;
    public equals(param0: Object): boolean;
    public requiresTunnel(): boolean;
    public socketAddress(): InetSocketAddress;
    public address(): Address;
    public hashCode(): number;
}
