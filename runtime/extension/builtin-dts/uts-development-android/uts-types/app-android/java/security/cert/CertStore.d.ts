import CRLSelector from '../../../java/security/cert/CRLSelector';
import CertStoreParameters from '../../../java/security/cert/CertStoreParameters';
import Collection from '../../../java/util/Collection';
import Class from '../../../java/lang/Class';
import CertSelector from '../../../java/security/cert/CertSelector';
import CertStoreSpi from '../../../java/security/cert/CertStoreSpi';
import Provider from '../../../java/security/Provider';
export default class CertStore {
    public static class: Class<CertStore>;
    protected constructor(param0: CertStoreSpi, param1: Provider, param2: string, param3: CertStoreParameters);
    public getProvider(): Provider;
    public getCertificates(param0: CertSelector): Collection<any>;
    public getCRLs(param0: CRLSelector): Collection<any>;
    public getType(): string;
    public getCertStoreParameters(): CertStoreParameters;
    public static getInstance(param0: string, param1: CertStoreParameters): CertStore;
    public static getDefaultType(): string;
    public static getInstance(param0: string, param1: CertStoreParameters, param2: string): CertStore;
    public static getInstance(param0: string, param1: CertStoreParameters, param2: Provider): CertStore;
}
