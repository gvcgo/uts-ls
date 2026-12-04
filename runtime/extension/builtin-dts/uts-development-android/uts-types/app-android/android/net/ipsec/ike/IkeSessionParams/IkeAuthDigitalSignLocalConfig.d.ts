import X509Certificate from '../../../../../java/security/cert/X509Certificate';
import List from '../../../../../java/util/List';
import PrivateKey from '../../../../../java/security/PrivateKey';
import IkeAuthConfig from '../../../../../android/net/ipsec/ike/IkeSessionParams/IkeAuthConfig';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class IkeAuthDigitalSignLocalConfig extends IkeAuthConfig {
    public static class: Class<IkeAuthDigitalSignLocalConfig>;
    public constructor();
    public getClientEndCertificate(): X509Certificate;
    public getPrivateKey(): PrivateKey;
    public equals(param0: Object): boolean;
    public getIntermediateCertificates(): List<any>;
    public hashCode(): number;
}
