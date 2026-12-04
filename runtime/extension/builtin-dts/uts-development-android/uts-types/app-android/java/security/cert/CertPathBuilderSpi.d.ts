import CertPathParameters from '../../../java/security/cert/CertPathParameters';
import CertPathChecker from '../../../java/security/cert/CertPathChecker';
import CertPathBuilderResult from '../../../java/security/cert/CertPathBuilderResult';
import Class from '../../../java/lang/Class';
export default class CertPathBuilderSpi {
    public static class: Class<CertPathBuilderSpi>;
    public constructor();
    public engineGetRevocationChecker(): CertPathChecker;
    public engineBuild(param0: CertPathParameters): CertPathBuilderResult;
}
