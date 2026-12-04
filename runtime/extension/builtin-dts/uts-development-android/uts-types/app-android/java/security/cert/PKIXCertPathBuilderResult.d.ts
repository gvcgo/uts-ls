import PublicKey from '../../../java/security/PublicKey';
import Class from '../../../java/lang/Class';
import CertPathBuilderResult from '../../../java/security/cert/CertPathBuilderResult';
import CertPath from '../../../java/security/cert/CertPath';
import TrustAnchor from '../../../java/security/cert/TrustAnchor';
import PolicyNode from '../../../java/security/cert/PolicyNode';
import PKIXCertPathValidatorResult from '../../../java/security/cert/PKIXCertPathValidatorResult';
export default class PKIXCertPathBuilderResult extends PKIXCertPathValidatorResult implements CertPathBuilderResult {
    public static class: Class<PKIXCertPathBuilderResult>;
    public constructor(param0: CertPath, param1: TrustAnchor, param2: PolicyNode, param3: PublicKey);
    public toString(): string;
    public getCertPath(): CertPath;
}
