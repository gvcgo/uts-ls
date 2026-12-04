import Iterator from '../../../java/util/Iterator';
import Collection from '../../../java/util/Collection';
import CertPath from '../../../java/security/cert/CertPath';
import Provider from '../../../java/security/Provider';
import CertificateFactorySpi from '../../../java/security/cert/CertificateFactorySpi';
import List from '../../../java/util/List';
import Certificate from '../../../java/security/cert/Certificate';
import Class from '../../../java/lang/Class';
import CRL from '../../../java/security/cert/CRL';
import InputStream from '../../../java/io/InputStream';
export default class CertificateFactory {
    public static class: Class<CertificateFactory>;
    protected constructor(param0: CertificateFactorySpi, param1: Provider, param2: string);
    public getProvider(): Provider;
    public getType(): string;
    public getCertPathEncodings(): Iterator<any>;
    public generateCertPath(param0: InputStream): CertPath;
    public generateCRL(param0: InputStream): CRL;
    public generateCertPath(param0: List<any>): CertPath;
    public generateCertificate(param0: InputStream): Certificate;
    public generateCertPath(param0: InputStream, param1: string): CertPath;
    public generateCRLs(param0: InputStream): Collection<any>;
    public generateCertificates(param0: InputStream): Collection<any>;
    public static getInstance(param0: string, param1: string): CertificateFactory;
    public static getInstance(param0: string): CertificateFactory;
    public static getInstance(param0: string, param1: Provider): CertificateFactory;
}
