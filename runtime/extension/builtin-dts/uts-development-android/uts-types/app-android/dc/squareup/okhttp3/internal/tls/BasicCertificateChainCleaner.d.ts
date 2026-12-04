import X509Certificate from '../../../../../java/security/cert/X509Certificate';
import List from '../../../../../java/util/List';
import CertificateChainCleaner from '../../../../../dc/squareup/okhttp3/internal/tls/CertificateChainCleaner';
import TrustRootIndex from '../../../../../dc/squareup/okhttp3/internal/tls/TrustRootIndex';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class BasicCertificateChainCleaner extends CertificateChainCleaner {
    public static class: Class<BasicCertificateChainCleaner>;
    public constructor(param0: TrustRootIndex);
    public equals(param0: Object): boolean;
    public clean(param0: List<any>, param1: string): List<any>;
    public hashCode(): number;
}
