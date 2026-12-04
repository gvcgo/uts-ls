import SocketAddress from '../../java/net/SocketAddress';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import { Type } from '../../java/net/Proxy/Type';
export default class Proxy {
    public static class: Class<Proxy>;
    public static NO_PROXY: Proxy;
    static Type: typeof Type;
    public constructor(param0: Type, param1: SocketAddress);
    public toString(): string;
    public equals(param0: Object): boolean;
    public type(): Type;
    public address(): SocketAddress;
    public hashCode(): number;
}
