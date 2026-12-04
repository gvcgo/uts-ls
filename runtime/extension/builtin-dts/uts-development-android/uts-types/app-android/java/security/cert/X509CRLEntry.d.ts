import X500Principal from '../../../javax/security/auth/x500/X500Principal';
import Date from '../../../java/util/Date';
import { CRLReason } from '../../../java/security/cert/CRLReason';
import X509Extension from '../../../java/security/cert/X509Extension';
import Object from '../../../java/lang/Object';
import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
export default class X509CRLEntry implements X509Extension {
    public static class: Class<X509CRLEntry>;
    public constructor();
    public getEncoded(): number[];
    public toString(): string;
    public getCertificateIssuer(): X500Principal;
    public equals(param0: Object): boolean;
    public getSerialNumber(): BigInteger;
    public hasExtensions(): boolean;
    public getRevocationDate(): Date;
    public getRevocationReason(): CRLReason;
    public hashCode(): number;
}
