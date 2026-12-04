import Cloneable from '../../../java/lang/Cloneable';
import Certificate from '../../../java/security/cert/Certificate';
import Collection from '../../../java/util/Collection';
import Set from '../../../java/util/Set';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import CertPathChecker from '../../../java/security/cert/CertPathChecker';
export default class PKIXCertPathChecker implements CertPathChecker, Cloneable {
    public static class: Class<PKIXCertPathChecker>;
    protected constructor();
    public getSupportedExtensions(): Set<any>;
    public check(param0: Certificate, param1: Collection<any>): void;
    public check(param0: Certificate): void;
    public clone(): Object;
    public init(param0: boolean): void;
    public isForwardCheckingSupported(): boolean;
}
