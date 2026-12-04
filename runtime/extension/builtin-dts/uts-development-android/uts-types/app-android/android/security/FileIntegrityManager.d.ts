import X509Certificate from '../../java/security/cert/X509Certificate';
import Class from '../../java/lang/Class';
export default class FileIntegrityManager {
    public static class: Class<FileIntegrityManager>;
    public constructor();
    public isApkVeritySupported(): boolean;
    public isAppSourceCertificateTrusted(param0: X509Certificate): boolean;
}
