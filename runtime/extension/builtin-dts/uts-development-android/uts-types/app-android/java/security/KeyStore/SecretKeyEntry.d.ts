import Set from '../../../java/util/Set';
import Entry from '../../../java/security/KeyStore/Entry';
import Class from '../../../java/lang/Class';
import SecretKey from '../../../javax/crypto/SecretKey';
export default class SecretKeyEntry implements Entry {
    public static class: Class<SecretKeyEntry>;
    public constructor(param0: SecretKey);
    public constructor(param0: SecretKey, param1: Set<any>);
    public toString(): string;
    public getAttributes(): Set<any>;
    public getSecretKey(): SecretKey;
}
