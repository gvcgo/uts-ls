import CertStoreParameters from '../../../java/security/cert/CertStoreParameters';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class LDAPCertStoreParameters implements CertStoreParameters {
    public static class: Class<LDAPCertStoreParameters>;
    public constructor();
    public constructor(param0: string, param1: number);
    public constructor(param0: string);
    public toString(): string;
    public getPort(): number;
    public clone(): Object;
    public getServerName(): string;
}
