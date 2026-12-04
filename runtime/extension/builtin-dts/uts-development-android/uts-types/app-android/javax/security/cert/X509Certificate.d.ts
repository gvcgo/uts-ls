import Principal from '../../../java/security/Principal';
import Date from '../../../java/util/Date';
import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
import Certificate from '../../../javax/security/cert/Certificate';
import InputStream from '../../../java/io/InputStream';
export default class X509Certificate extends Certificate {
    public static class: Class<X509Certificate>;
    public constructor();
    public checkValidity(): void;
    public getSerialNumber(): BigInteger;
    public getNotAfter(): Date;
    public getSigAlgName(): string;
    public getVersion(): number;
    public getNotBefore(): Date;
    public checkValidity(param0: Date): void;
    public getSubjectDN(): Principal;
    public getIssuerDN(): Principal;
    public getSigAlgParams(): number[];
    public getSigAlgOID(): string;
    public static getInstance(param0: InputStream): X509Certificate;
    public static getInstance(param0: number[]): X509Certificate;
}
