import Context from '../../../android/content/Context';
import WritableIdentityCredential from '../../../android/security/identity/WritableIdentityCredential';
import IdentityCredential from '../../../android/security/identity/IdentityCredential';
import Class from '../../../java/lang/Class';
export default class IdentityCredentialStore {
    public static class: Class<IdentityCredentialStore>;
    public static CIPHERSUITE_ECDHE_HKDF_ECDSA_WITH_AES_256_GCM_SHA256: number;
    public constructor();
    public createCredential(param0: string, param1: string): WritableIdentityCredential;
    public getSupportedDocTypes(): string[];
    public getCredentialByName(param0: string, param1: number): IdentityCredential;
    public deleteCredentialByName(param0: string): number[];
    public static getDirectAccessInstance(param0: Context): IdentityCredentialStore;
    public static getInstance(param0: Context): IdentityCredentialStore;
}
