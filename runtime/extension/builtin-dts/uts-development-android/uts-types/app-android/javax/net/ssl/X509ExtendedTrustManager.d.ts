import X509Certificate from '../../../java/security/cert/X509Certificate';
import Socket from '../../../java/net/Socket';
import X509TrustManager from '../../../javax/net/ssl/X509TrustManager';
import Class from '../../../java/lang/Class';
import SSLEngine from '../../../javax/net/ssl/SSLEngine';
export default class X509ExtendedTrustManager implements X509TrustManager {
    public static class: Class<X509ExtendedTrustManager>;
    public constructor();
    public checkServerTrusted(param0: X509Certificate[], param1: string, param2: SSLEngine): void;
    public checkClientTrusted(param0: X509Certificate[], param1: string, param2: Socket): void;
    public checkServerTrusted(param0: X509Certificate[], param1: string, param2: Socket): void;
    public checkClientTrusted(param0: X509Certificate[], param1: string, param2: SSLEngine): void;
}
