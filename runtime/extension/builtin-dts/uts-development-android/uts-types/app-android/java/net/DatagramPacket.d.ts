import InetAddress from '../../java/net/InetAddress';
import SocketAddress from '../../java/net/SocketAddress';
import Class from '../../java/lang/Class';
export default class DatagramPacket {
    public static class: Class<DatagramPacket>;
    public constructor(param0: number[], param1: number, param2: number, param3: InetAddress, param4: number);
    public constructor(param0: number[], param1: number, param2: number, param3: SocketAddress);
    public constructor(param0: number[], param1: number, param2: SocketAddress);
    public constructor(param0: number[], param1: number, param2: number);
    public constructor(param0: number[], param1: number, param2: InetAddress, param3: number);
    public constructor(param0: number[], param1: number);
    public setPort(param0: number): void;
    public getPort(): number;
    public setData(param0: number[], param1: number, param2: number): void;
    public getSocketAddress(): SocketAddress;
    public setData(param0: number[]): void;
    public getData(): number[];
    public getOffset(): number;
    public getAddress(): InetAddress;
    public getLength(): number;
    public setLength(param0: number): void;
    public setSocketAddress(param0: SocketAddress): void;
    public setAddress(param0: InetAddress): void;
}
