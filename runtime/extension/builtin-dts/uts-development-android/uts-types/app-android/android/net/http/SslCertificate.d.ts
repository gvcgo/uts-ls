import X509Certificate from '../../../java/security/cert/X509Certificate';
import Bundle from '../../../android/os/Bundle';
import DName from '../../../android/net/http/SslCertificate/DName';
import Date from '../../../java/util/Date';
import Class from '../../../java/lang/Class';
export default class SslCertificate {
    public static class: Class<SslCertificate>;
    public constructor(param0: X509Certificate);
    public constructor(param0: string, param1: string, param2: string, param3: string);
    public constructor(param0: string, param1: string, param2: Date, param3: Date);
    public getIssuedTo(): DName;
    public getValidNotAfter(): string;
    public toString(): string;
    public getX509Certificate(): X509Certificate;
    public getValidNotAfterDate(): Date;
    public getValidNotBefore(): string;
    public getValidNotBeforeDate(): Date;
    public getIssuedBy(): DName;
    public static saveState(param0: SslCertificate): Bundle;
    public static restoreState(param0: Bundle): SslCertificate;
}
