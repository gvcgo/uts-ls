import Throwable from '../../../java/lang/Throwable';
import GeneralSecurityException from '../../../java/security/GeneralSecurityException';
import Class from '../../../java/lang/Class';
import CertPath from '../../../java/security/cert/CertPath';
import { BasicReason } from '../../../java/security/cert/CertPathValidatorException/BasicReason';
import Reason from '../../../java/security/cert/CertPathValidatorException/Reason';
export default class CertPathValidatorException extends GeneralSecurityException {
    public static class: Class<CertPathValidatorException>;
    static BasicReason: typeof BasicReason;
    static Reason: typeof Reason;
    public constructor();
    public constructor(param0: string, param1: Throwable, param2: CertPath, param3: number, param4: Reason);
    public constructor(param0: string);
    public constructor(param0: string, param1: Throwable, param2: CertPath, param3: number);
    public constructor(param0: Throwable);
    public constructor(param0: string, param1: Throwable);
    public getReason(): Reason;
    public getCertPath(): CertPath;
    public getIndex(): number;
}
