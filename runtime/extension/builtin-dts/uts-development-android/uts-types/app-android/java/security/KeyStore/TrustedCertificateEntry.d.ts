import Certificate from '../../../java/security/cert/Certificate';
import Set from '../../../java/util/Set';
import Entry from '../../../java/security/KeyStore/Entry';
import Class from '../../../java/lang/Class';
export default class TrustedCertificateEntry implements Entry {
    public static class: Class<TrustedCertificateEntry>;
    public constructor(param0: Certificate, param1: Set<any>);
    public constructor(param0: Certificate);
    public toString(): string;
    public getAttributes(): Set<any>;
    public getTrustedCertificate(): Certificate;
}
