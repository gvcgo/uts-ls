import X509Certificate from '../../../java/security/cert/X509Certificate';
import TrustManager from '../../../javax/net/ssl/TrustManager';
import Class from '../../../java/lang/Class';
export default interface X509TrustManager extends TrustManager {
    getAcceptedIssuers(): X509Certificate[];
    checkServerTrusted(param0: X509Certificate[], param1: string): void;
    checkClientTrusted(param0: X509Certificate[], param1: string): void;
}
