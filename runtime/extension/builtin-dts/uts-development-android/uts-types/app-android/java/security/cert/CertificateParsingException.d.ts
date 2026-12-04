import Throwable from '../../../java/lang/Throwable';
import Class from '../../../java/lang/Class';
import CertificateException from '../../../java/security/cert/CertificateException';
export default class CertificateParsingException extends CertificateException {
    public static class: Class<CertificateParsingException>;
    public constructor();
    public constructor(param0: string);
    public constructor(param0: Throwable);
    public constructor(param0: string, param1: Throwable);
}
