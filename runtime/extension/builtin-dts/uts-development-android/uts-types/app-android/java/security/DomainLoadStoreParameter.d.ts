import ProtectionParameter from '../../java/security/KeyStore/ProtectionParameter';
import Map from '../../java/util/Map';
import Class from '../../java/lang/Class';
import LoadStoreParameter from '../../java/security/KeyStore/LoadStoreParameter';
import URI from '../../java/net/URI';
export default class DomainLoadStoreParameter implements LoadStoreParameter {
    public static class: Class<DomainLoadStoreParameter>;
    public constructor(param0: URI, param1: Map<any, any>);
    public getConfiguration(): URI;
    public getProtectionParams(): Map<any, any>;
    public getProtectionParameter(): ProtectionParameter;
}
