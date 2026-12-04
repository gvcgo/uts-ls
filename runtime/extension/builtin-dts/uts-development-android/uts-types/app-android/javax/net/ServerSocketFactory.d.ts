import ServerSocket from '../../java/net/ServerSocket';
import InetAddress from '../../java/net/InetAddress';
import Class from '../../java/lang/Class';
export default class ServerSocketFactory {
    public static class: Class<ServerSocketFactory>;
    protected constructor();
    public createServerSocket(): ServerSocket;
    public createServerSocket(param0: number, param1: number): ServerSocket;
    public createServerSocket(param0: number): ServerSocket;
    public createServerSocket(param0: number, param1: number, param2: InetAddress): ServerSocket;
    public static getDefault(): ServerSocketFactory;
}
