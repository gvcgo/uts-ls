import X509Certificate from '../../../java/security/cert/X509Certificate';
import List from '../../../java/util/List';
import X509TrustManager from '../../../javax/net/ssl/X509TrustManager';
import Class from '../../../java/lang/Class';
export default class X509TrustManagerExtensions {
    public static class: Class<X509TrustManagerExtensions>;
    public constructor(param0: X509TrustManager);
    public checkServerTrusted(param0: X509Certificate[], param1: string, param2: string): List<any>;
    public isSameTrustConfiguration(param0: string, param1: string): boolean;
    public isUserAddedCertificate(param0: X509Certificate): boolean;
}
