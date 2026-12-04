import InetAddress from '../../java/net/InetAddress';
import Socket from '../../java/net/Socket';
import Class from '../../java/lang/Class';
export default class SocketFactory {
    public static class: Class<SocketFactory>;
    protected constructor();
    public createSocket(param0: string, param1: number, param2: InetAddress, param3: number): Socket;
    public createSocket(param0: string, param1: number): Socket;
    public createSocket(param0: InetAddress, param1: number): Socket;
    public createSocket(param0: InetAddress, param1: number, param2: InetAddress, param3: number): Socket;
    public createSocket(): Socket;
    public static getDefault(): SocketFactory;
}
