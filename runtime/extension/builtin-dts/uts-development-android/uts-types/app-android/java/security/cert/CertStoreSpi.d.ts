import CRLSelector from '../../../java/security/cert/CRLSelector';
import CertStoreParameters from '../../../java/security/cert/CertStoreParameters';
import Collection from '../../../java/util/Collection';
import Class from '../../../java/lang/Class';
import CertSelector from '../../../java/security/cert/CertSelector';
export default class CertStoreSpi {
    public static class: Class<CertStoreSpi>;
    public constructor(param0: CertStoreParameters);
    public engineGetCRLs(param0: CRLSelector): Collection<any>;
    public engineGetCertificates(param0: CertSelector): Collection<any>;
}
