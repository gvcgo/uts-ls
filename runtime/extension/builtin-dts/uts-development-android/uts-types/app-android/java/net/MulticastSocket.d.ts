import InetAddress from '../../java/net/InetAddress';
import DatagramSocket from '../../java/net/DatagramSocket';
import SocketAddress from '../../java/net/SocketAddress';
import NetworkInterface from '../../java/net/NetworkInterface';
import Class from '../../java/lang/Class';
import DatagramPacket from '../../java/net/DatagramPacket';
export default class MulticastSocket extends DatagramSocket {
    public static class: Class<MulticastSocket>;
    public constructor(param0: number);
    public constructor(param0: SocketAddress);
    public constructor();
    public joinGroup(param0: SocketAddress, param1: NetworkInterface): void;
    public getInterface(): InetAddress;
    public leaveGroup(param0: SocketAddress, param1: NetworkInterface): void;
    public getNetworkInterface(): NetworkInterface;
    public setTTL(param0: number): void;
    public setInterface(param0: InetAddress): void;
    public getTTL(): number;
    public send(param0: DatagramPacket, param1: number): void;
    public getLoopbackMode(): boolean;
    public setTimeToLive(param0: number): void;
    public setLoopbackMode(param0: boolean): void;
    public leaveGroup(param0: InetAddress): void;
    public setNetworkInterface(param0: NetworkInterface): void;
    public joinGroup(param0: InetAddress): void;
    public getTimeToLive(): number;
}
