import X509Certificate from '../../../../java/security/cert/X509Certificate';
import AccessControlProfile from '../../../../android/security/identity/AccessControlProfile';
import AccessControlProfileId from '../../../../android/security/identity/AccessControlProfileId';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: AccessControlProfileId);
    public build(): AccessControlProfile;
    public setUserAuthenticationTimeout(param0: number): Builder;
    public setUserAuthenticationRequired(param0: boolean): Builder;
    public setReaderCertificate(param0: X509Certificate): Builder;
}
