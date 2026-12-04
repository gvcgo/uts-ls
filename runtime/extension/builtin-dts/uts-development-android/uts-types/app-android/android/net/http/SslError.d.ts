import X509Certificate from '../../../java/security/cert/X509Certificate';
import Class from '../../../java/lang/Class';
import SslCertificate from '../../../android/net/http/SslCertificate';
export default class SslError {
    public static class: Class<SslError>;
    public static SSL_IDMISMATCH: number;
    public static SSL_INVALID: number;
    public static SSL_MAX_ERROR: number;
    public static SSL_UNTRUSTED: number;
    public static SSL_EXPIRED: number;
    public static SSL_NOTYETVALID: number;
    public static SSL_DATE_INVALID: number;
    public constructor(param0: number, param1: SslCertificate);
    public constructor(param0: number, param1: X509Certificate, param2: string);
    public constructor(param0: number, param1: X509Certificate);
    public constructor(param0: number, param1: SslCertificate, param2: string);
    public toString(): string;
    public getUrl(): string;
    public getCertificate(): SslCertificate;
    public hasError(param0: number): boolean;
    public addError(param0: number): boolean;
    public getPrimaryError(): number;
}
