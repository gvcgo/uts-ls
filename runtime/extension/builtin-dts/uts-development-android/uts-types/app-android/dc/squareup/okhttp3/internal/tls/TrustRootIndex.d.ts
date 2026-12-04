import X509Certificate from '../../../../../java/security/cert/X509Certificate';
import Class from '../../../../../java/lang/Class';
export default interface TrustRootIndex {
    findByIssuerAndSignature(param0: X509Certificate): X509Certificate;
}
