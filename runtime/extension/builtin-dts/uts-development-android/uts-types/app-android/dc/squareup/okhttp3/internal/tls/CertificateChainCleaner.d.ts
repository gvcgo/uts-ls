import X509Certificate from '../../../../../java/security/cert/X509Certificate';
import List from '../../../../../java/util/List';
import X509TrustManager from '../../../../../javax/net/ssl/X509TrustManager';
import Class from '../../../../../java/lang/Class';
export default class CertificateChainCleaner {
    public static class: Class<CertificateChainCleaner>;
    public constructor();
    public clean(param0: List<any>, param1: string): List<any>;
    public static get(param0: X509Certificate[]): CertificateChainCleaner;
    public static get(param0: X509TrustManager): CertificateChainCleaner;
}
