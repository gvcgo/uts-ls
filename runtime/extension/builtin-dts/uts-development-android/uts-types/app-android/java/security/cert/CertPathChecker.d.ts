import Certificate from '../../../java/security/cert/Certificate';
import Class from '../../../java/lang/Class';
export default interface CertPathChecker {
    check(param0: Certificate): void;
    init(param0: boolean): void;
    isForwardCheckingSupported(): boolean;
}
