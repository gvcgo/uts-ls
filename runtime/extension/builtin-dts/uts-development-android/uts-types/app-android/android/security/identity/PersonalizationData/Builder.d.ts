import AccessControlProfile from '../../../../android/security/identity/AccessControlProfile';
import Collection from '../../../../java/util/Collection';
import Class from '../../../../java/lang/Class';
import PersonalizationData from '../../../../android/security/identity/PersonalizationData';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public putEntry(param0: string, param1: string, param2: Collection<any>, param3: number[]): Builder;
    public addAccessControlProfile(param0: AccessControlProfile): Builder;
    public build(): PersonalizationData;
}
