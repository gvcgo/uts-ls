import InetAddress from '../../../java/net/InetAddress';
import SocketFactory from '../../../javax/net/SocketFactory';
import Socket from '../../../java/net/Socket';
import Class from '../../../java/lang/Class';
export default class SSLSocketFactory extends SocketFactory {
    public static class: Class<SSLSocketFactory>;
    public constructor();
    public createSocket(param0: string, param1: number, param2: InetAddress, param3: number): Socket;
    public createSocket(param0: string, param1: number): Socket;
    public createSocket(param0: InetAddress, param1: number): Socket;
    public getSupportedCipherSuites(): string[];
    public createSocket(param0: InetAddress, param1: number, param2: InetAddress, param3: number): Socket;
    public createSocket(): Socket;
    public getDefaultCipherSuites(): string[];
    public static getDefault(): SocketFactory;
}
