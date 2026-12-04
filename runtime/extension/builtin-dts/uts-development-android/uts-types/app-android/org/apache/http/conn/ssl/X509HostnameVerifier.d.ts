import X509Certificate from '../../../../../java/security/cert/X509Certificate';
import SSLSession from '../../../../../javax/net/ssl/SSLSession';
import SSLSocket from '../../../../../javax/net/ssl/SSLSocket';
import Class from '../../../../../java/lang/Class';
import HostnameVerifier from '../../../../../javax/net/ssl/HostnameVerifier';
export default interface X509HostnameVerifier extends HostnameVerifier {
    verify(param0: string, param1: SSLSocket): void;
    verify(param0: string, param1: SSLSession): boolean;
    verify(param0: string, param1: X509Certificate): void;
    verify(param0: string, param1: string[], param2: string[]): void;
}
