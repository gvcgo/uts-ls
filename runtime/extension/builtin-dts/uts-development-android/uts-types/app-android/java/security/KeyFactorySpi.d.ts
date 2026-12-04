import Key from '../../java/security/Key';
import KeySpec from '../../java/security/spec/KeySpec';
import PrivateKey from '../../java/security/PrivateKey';
import PublicKey from '../../java/security/PublicKey';
import Class from '../../java/lang/Class';
export default class KeyFactorySpi {
    public static class: Class<KeyFactorySpi>;
    public constructor();
    protected engineGeneratePrivate(param0: KeySpec): PrivateKey;
    protected engineGeneratePublic(param0: KeySpec): PublicKey;
    protected engineGetKeySpec<T>(param0: Key, param1: Class<any>): KeySpec;
    protected engineTranslateKey(param0: Key): Key;
}
