import X500Principal from '../../../javax/security/auth/x500/X500Principal';
import { CRLReason } from '../../../java/security/cert/CRLReason';
import Date from '../../../java/util/Date';
import Map from '../../../java/util/Map';
import Class from '../../../java/lang/Class';
import CertificateException from '../../../java/security/cert/CertificateException';
export default class CertificateRevokedException extends CertificateException {
    public static class: Class<CertificateRevokedException>;
    public constructor(param0: Date, param1: CRLReason, param2: X500Principal, param3: Map<any, any>);
    public getInvalidityDate(): Date;
    public getExtensions(): Map<any, any>;
    public getRevocationDate(): Date;
    public getMessage(): string;
    public getRevocationReason(): CRLReason;
    public getAuthorityName(): X500Principal;
}
