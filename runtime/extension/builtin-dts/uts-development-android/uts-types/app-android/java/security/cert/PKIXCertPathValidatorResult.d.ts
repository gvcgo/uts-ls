import PublicKey from '../../../java/security/PublicKey';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import CertPathValidatorResult from '../../../java/security/cert/CertPathValidatorResult';
import TrustAnchor from '../../../java/security/cert/TrustAnchor';
import PolicyNode from '../../../java/security/cert/PolicyNode';
export default class PKIXCertPathValidatorResult implements CertPathValidatorResult {
    public static class: Class<PKIXCertPathValidatorResult>;
    public constructor(param0: TrustAnchor, param1: PolicyNode, param2: PublicKey);
    public toString(): string;
    public getPolicyTree(): PolicyNode;
    public getPublicKey(): PublicKey;
    public clone(): Object;
    public getTrustAnchor(): TrustAnchor;
}
