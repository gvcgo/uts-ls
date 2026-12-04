import List from '../../../java/util/List';
import Certificate from '../../../java/security/cert/Certificate';
import Iterator from '../../../java/util/Iterator';
import Collection from '../../../java/util/Collection';
import Class from '../../../java/lang/Class';
import CertPath from '../../../java/security/cert/CertPath';
import CRL from '../../../java/security/cert/CRL';
import InputStream from '../../../java/io/InputStream';
export default class CertificateFactorySpi {
    public static class: Class<CertificateFactorySpi>;
    public constructor();
    public engineGenerateCertPath(param0: InputStream, param1: string): CertPath;
    public engineGenerateCertPath(param0: List<any>): CertPath;
    public engineGetCertPathEncodings(): Iterator<any>;
    public engineGenerateCRLs(param0: InputStream): Collection<any>;
    public engineGenerateCRL(param0: InputStream): CRL;
    public engineGenerateCertPath(param0: InputStream): CertPath;
    public engineGenerateCertificates(param0: InputStream): Collection<any>;
    public engineGenerateCertificate(param0: InputStream): Certificate;
}
