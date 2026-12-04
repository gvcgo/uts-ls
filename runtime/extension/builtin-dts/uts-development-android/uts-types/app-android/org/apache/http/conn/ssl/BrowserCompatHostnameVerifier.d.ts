import X509Certificate from '../../../../../java/security/cert/X509Certificate';
import AbstractVerifier from '../../../../../org/apache/http/conn/ssl/AbstractVerifier';
import SSLSession from '../../../../../javax/net/ssl/SSLSession';
import SSLSocket from '../../../../../javax/net/ssl/SSLSocket';
import Class from '../../../../../java/lang/Class';
export default class BrowserCompatHostnameVerifier extends AbstractVerifier {
    public static class: Class<BrowserCompatHostnameVerifier>;
    public constructor();
    public toString(): string;
    public verify(param0: string, param1: SSLSocket): void;
    public verify(param0: string, param1: SSLSession): boolean;
    public verify(param0: string, param1: string[], param2: string[], param3: boolean): void;
    public verify(param0: string, param1: X509Certificate): void;
}
