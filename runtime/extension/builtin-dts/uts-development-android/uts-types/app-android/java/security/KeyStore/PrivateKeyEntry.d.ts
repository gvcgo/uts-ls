import Certificate from '../../../java/security/cert/Certificate';
import PrivateKey from '../../../java/security/PrivateKey';
import Set from '../../../java/util/Set';
import Entry from '../../../java/security/KeyStore/Entry';
import Class from '../../../java/lang/Class';
export default class PrivateKeyEntry implements Entry {
    public static class: Class<PrivateKeyEntry>;
    public constructor(param0: PrivateKey, param1: Certificate[]);
    public constructor(param0: PrivateKey, param1: Certificate[], param2: Set<any>);
    public toString(): string;
    public getPrivateKey(): PrivateKey;
    public getAttributes(): Set<any>;
    public getCertificateChain(): Certificate[];
    public getCertificate(): Certificate;
}
