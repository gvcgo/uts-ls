import CertPathParameters from '../../../java/security/cert/CertPathParameters';
import CertPathChecker from '../../../java/security/cert/CertPathChecker';
import Class from '../../../java/lang/Class';
import CertPath from '../../../java/security/cert/CertPath';
import CertPathValidatorResult from '../../../java/security/cert/CertPathValidatorResult';
export default class CertPathValidatorSpi {
    public static class: Class<CertPathValidatorSpi>;
    public constructor();
    public engineGetRevocationChecker(): CertPathChecker;
    public engineValidate(param0: CertPath, param1: CertPathParameters): CertPathValidatorResult;
}
