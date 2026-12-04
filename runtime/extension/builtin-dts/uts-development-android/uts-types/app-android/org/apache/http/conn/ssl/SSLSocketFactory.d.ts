import Socket from '../../../../../java/net/Socket';
import LayeredSocketFactory from '../../../../../org/apache/http/conn/scheme/LayeredSocketFactory';
import KeyStore from '../../../../../java/security/KeyStore';
import InetAddress from '../../../../../java/net/InetAddress';
import SecureRandom from '../../../../../java/security/SecureRandom';
import HostNameResolver from '../../../../../org/apache/http/conn/scheme/HostNameResolver';
import X509HostnameVerifier from '../../../../../org/apache/http/conn/ssl/X509HostnameVerifier';
import HttpParams from '../../../../../org/apache/http/params/HttpParams';
import Class from '../../../../../java/lang/Class';
export default class SSLSocketFactory implements LayeredSocketFactory {
    public static class: Class<SSLSocketFactory>;
    public static ALLOW_ALL_HOSTNAME_VERIFIER: X509HostnameVerifier;
    public static SSL: string;
    public static TLS: string;
    public static BROWSER_COMPATIBLE_HOSTNAME_VERIFIER: X509HostnameVerifier;
    public static STRICT_HOSTNAME_VERIFIER: X509HostnameVerifier;
    public static SSLV2: string;
    public constructor(param0: KeyStore, param1: string, param2: KeyStore);
    public constructor(param0: KeyStore, param1: string);
    public constructor(param0: KeyStore);
    public constructor(param0: string, param1: KeyStore, param2: string, param3: KeyStore, param4: SecureRandom, param5: HostNameResolver);
    public setHostnameVerifier(param0: X509HostnameVerifier): void;
    public isSecure(param0: Socket): boolean;
    public connectSocket(param0: Socket, param1: string, param2: number, param3: InetAddress, param4: number, param5: HttpParams): Socket;
    public getHostnameVerifier(): X509HostnameVerifier;
    public createSocket(): Socket;
    public createSocket(param0: Socket, param1: string, param2: number, param3: boolean): Socket;
    public static getSocketFactory(): SSLSocketFactory;
}
