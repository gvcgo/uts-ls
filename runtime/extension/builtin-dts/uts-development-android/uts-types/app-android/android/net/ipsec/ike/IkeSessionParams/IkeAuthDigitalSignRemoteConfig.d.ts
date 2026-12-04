import X509Certificate from '../../../../../java/security/cert/X509Certificate';
import IkeAuthConfig from '../../../../../android/net/ipsec/ike/IkeSessionParams/IkeAuthConfig';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class IkeAuthDigitalSignRemoteConfig extends IkeAuthConfig {
    public static class: Class<IkeAuthDigitalSignRemoteConfig>;
    public constructor();
    public equals(param0: Object): boolean;
    public getRemoteCaCert(): X509Certificate;
    public hashCode(): number;
}
