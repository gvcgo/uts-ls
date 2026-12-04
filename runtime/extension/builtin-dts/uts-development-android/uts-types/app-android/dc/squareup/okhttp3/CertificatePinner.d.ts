import ByteString from '../../../dc/squareup/okio/ByteString';
import X509Certificate from '../../../java/security/cert/X509Certificate';
import Builder from '../../../dc/squareup/okhttp3/CertificatePinner/Builder';
import Set from '../../../java/util/Set';
import List from '../../../java/util/List';
import Certificate from '../../../java/security/cert/Certificate';
import CertificateChainCleaner from '../../../dc/squareup/okhttp3/internal/tls/CertificateChainCleaner';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class CertificatePinner {
    public static class: Class<CertificatePinner>;
    public static DEFAULT: CertificatePinner;
    static Builder: typeof Builder;
    public constructor(param0: Set<any>, param1: CertificateChainCleaner);
    public check(param0: string, param1: Certificate[]): void;
    public findMatchingPins(param0: string): List<any>;
    public equals(param0: Object): boolean;
    public withCertificateChainCleaner(param0: CertificateChainCleaner): CertificatePinner;
    public check(param0: string, param1: List<any>): void;
    public hashCode(): number;
    public static sha1(param0: X509Certificate): ByteString;
    public static pin(param0: Certificate): string;
    public static sha256(param0: X509Certificate): ByteString;
}
