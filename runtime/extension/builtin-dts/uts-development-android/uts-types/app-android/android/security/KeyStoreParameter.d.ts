import ProtectionParameter from '../../java/security/KeyStore/ProtectionParameter';
import Class from '../../java/lang/Class';
import Builder from '../../android/security/KeyStoreParameter/Builder';
export default class KeyStoreParameter implements ProtectionParameter {
    public static class: Class<KeyStoreParameter>;
    static Builder: typeof Builder;
    public isEncryptionRequired(): boolean;
}
