import CertStoreParameters from '../../../java/security/cert/CertStoreParameters';
import Collection from '../../../java/util/Collection';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class CollectionCertStoreParameters implements CertStoreParameters {
    public static class: Class<CollectionCertStoreParameters>;
    public constructor();
    public constructor(param0: Collection<any>);
    public toString(): string;
    public clone(): Object;
    public getCollection(): Collection<any>;
}
