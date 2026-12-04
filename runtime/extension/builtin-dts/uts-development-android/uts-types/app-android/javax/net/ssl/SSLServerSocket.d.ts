import InetAddress from '../../../java/net/InetAddress';
import ServerSocket from '../../../java/net/ServerSocket';
import SSLParameters from '../../../javax/net/ssl/SSLParameters';
import Class from '../../../java/lang/Class';
export default class SSLServerSocket extends ServerSocket {
    public static class: Class<SSLServerSocket>;
    protected constructor(param0: number);
    protected constructor(param0: number, param1: number);
    protected constructor(param0: number, param1: number, param2: InetAddress);
    protected constructor();
    public getWantClientAuth(): boolean;
    public toString(): string;
    public setUseClientMode(param0: boolean): void;
    public setWantClientAuth(param0: boolean): void;
    public getSupportedCipherSuites(): string[];
    public getEnabledProtocols(): string[];
    public getUseClientMode(): boolean;
    public setEnableSessionCreation(param0: boolean): void;
    public getEnabledCipherSuites(): string[];
    public setEnabledCipherSuites(param0: string[]): void;
    public getSSLParameters(): SSLParameters;
    public setSSLParameters(param0: SSLParameters): void;
    public getNeedClientAuth(): boolean;
    public setNeedClientAuth(param0: boolean): void;
    public setEnabledProtocols(param0: string[]): void;
    public getSupportedProtocols(): string[];
    public getEnableSessionCreation(): boolean;
}
