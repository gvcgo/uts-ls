import X509Certificate from '../../../../../java/security/cert/X509Certificate';
import List from '../../../../../java/util/List';
import SSLSession from '../../../../../javax/net/ssl/SSLSession';
import Class from '../../../../../java/lang/Class';
import HostnameVerifier from '../../../../../javax/net/ssl/HostnameVerifier';
export default class OkHostnameVerifier implements HostnameVerifier {
    public static class: Class<OkHostnameVerifier>;
    public static INSTANCE: OkHostnameVerifier;
    public verifyHostname(param0: string, param1: string): boolean;
    public verify(param0: string, param1: SSLSession): boolean;
    public verify(param0: string, param1: X509Certificate): boolean;
    public static allSubjectAltNames(param0: X509Certificate): List<any>;
}
