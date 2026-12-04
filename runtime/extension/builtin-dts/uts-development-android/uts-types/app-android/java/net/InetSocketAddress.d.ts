import InetAddress from '../../java/net/InetAddress';
import SocketAddress from '../../java/net/SocketAddress';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class InetSocketAddress extends SocketAddress {
    public static class: Class<InetSocketAddress>;
    public constructor(param0: number);
    public constructor(param0: InetAddress, param1: number);
    public constructor(param0: string, param1: number);
    public getHostName(): string;
    public toString(): string;
    public getHostString(): string;
    public getPort(): number;
    public equals(param0: Object): boolean;
    public isUnresolved(): boolean;
    public getAddress(): InetAddress;
    public hashCode(): number;
    public static createUnresolved(param0: string, param1: number): InetSocketAddress;
}
