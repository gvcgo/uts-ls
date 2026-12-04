import Collection from '../../../java/util/Collection';
import Class from '../../../java/lang/Class';
import PersonalizationData from '../../../android/security/identity/PersonalizationData';
export default class WritableIdentityCredential {
    public static class: Class<WritableIdentityCredential>;
    public constructor();
    public getCredentialKeyCertificateChain(param0: number[]): Collection<any>;
    public personalize(param0: PersonalizationData): number[];
}
