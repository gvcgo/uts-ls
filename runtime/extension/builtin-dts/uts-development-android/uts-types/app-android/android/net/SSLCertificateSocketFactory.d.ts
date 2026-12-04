import Socket from '../../java/net/Socket';
import SSLSessionCache from '../../android/net/SSLSessionCache';
import TrustManager from '../../javax/net/ssl/TrustManager';
import KeyManager from '../../javax/net/ssl/KeyManager';
import SSLSocketFactory from '../../javax/net/ssl/SSLSocketFactory';
import InetAddress from '../../java/net/InetAddress';
import SocketFactory from '../../javax/net/SocketFactory';
import Class from '../../java/lang/Class';
export default class SSLCertificateSocketFactory extends SSLSocketFactory {
    public static class: Class<SSLCertificateSocketFactory>;
    public constructor(param0: number);
    public setKeyManagers(param0: KeyManager[]): void;
    public setUseSessionTickets(param0: Socket, param1: boolean): void;
    public getSupportedCipherSuites(): string[];
    public setNpnProtocols(param0: number[][]): void;
    public setTrustManagers(param0: TrustManager[]): void;
    public getNpnSelectedProtocol(param0: Socket): number[];
    public setHostname(param0: Socket, param1: string): void;
    public createSocket(param0: string, param1: number, param2: InetAddress, param3: number): Socket;
    public createSocket(param0: string, param1: number): Socket;
    public createSocket(param0: InetAddress, param1: number): Socket;
    public createSocket(param0: InetAddress, param1: number, param2: InetAddress, param3: number): Socket;
    public createSocket(param0: Socket, param1: string, param2: number, param3: boolean): Socket;
    public createSocket(): Socket;
    public getDefaultCipherSuites(): string[];
    public static getDefault(param0: number, param1: SSLSessionCache): SSLSocketFactory;
    public static getInsecure(param0: number, param1: SSLSessionCache): SSLSocketFactory;
    public static getDefault(param0: number): SocketFactory;
}
