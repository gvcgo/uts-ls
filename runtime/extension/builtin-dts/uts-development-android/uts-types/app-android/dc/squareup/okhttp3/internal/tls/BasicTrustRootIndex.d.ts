import X509Certificate from '../../../../../java/security/cert/X509Certificate';
import Map from '../../../../../java/util/Map';
import TrustRootIndex from '../../../../../dc/squareup/okhttp3/internal/tls/TrustRootIndex';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class BasicTrustRootIndex implements TrustRootIndex {
    public static class: Class<BasicTrustRootIndex>;
    public constructor(param0: X509Certificate[]);
    public findByIssuerAndSignature(param0: X509Certificate): X509Certificate;
    public equals(param0: Object): boolean;
    public hashCode(): number;
}
