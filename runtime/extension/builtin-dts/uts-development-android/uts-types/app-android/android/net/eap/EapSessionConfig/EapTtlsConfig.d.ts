import X509Certificate from '../../../../java/security/cert/X509Certificate';
import EapMethodConfig from '../../../../android/net/eap/EapSessionConfig/EapMethodConfig';
import EapSessionConfig from '../../../../android/net/eap/EapSessionConfig';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class EapTtlsConfig extends EapMethodConfig {
    public static class: Class<EapTtlsConfig>;
    public constructor();
    public getServerCaCert(): X509Certificate;
    public equals(param0: Object): boolean;
    public getInnerEapSessionConfig(): EapSessionConfig;
    public hashCode(): number;
}
