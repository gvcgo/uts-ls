import X509Certificate from '../../../../../java/security/cert/X509Certificate';
import SSLSession from '../../../../../javax/net/ssl/SSLSession';
import X509HostnameVerifier from '../../../../../org/apache/http/conn/ssl/X509HostnameVerifier';
import SSLSocket from '../../../../../javax/net/ssl/SSLSocket';
import Class from '../../../../../java/lang/Class';
export default class AbstractVerifier implements X509HostnameVerifier {
    public static class: Class<AbstractVerifier>;
    public constructor();
    public verify(param0: string, param1: SSLSocket): void;
    public verify(param0: string, param1: SSLSession): boolean;
    public verify(param0: string, param1: string[], param2: string[], param3: boolean): void;
    public verify(param0: string, param1: X509Certificate): void;
    public static acceptableCountryWildcard(param0: string): boolean;
    public static getDNSSubjectAlts(param0: X509Certificate): string[];
    public static getCNs(param0: X509Certificate): string[];
    public static countDots(param0: string): number;
}
