import SSLSession from '../../../javax/net/ssl/SSLSession';
import Class from '../../../java/lang/Class';
export default interface HostnameVerifier {
    verify(param0: string, param1: SSLSession): boolean;
}
