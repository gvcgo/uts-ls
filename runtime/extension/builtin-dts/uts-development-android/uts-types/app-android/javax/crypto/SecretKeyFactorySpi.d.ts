import KeySpec from '../../java/security/spec/KeySpec';
import Class from '../../java/lang/Class';
import SecretKey from '../../javax/crypto/SecretKey';
export default class SecretKeyFactorySpi {
    public static class: Class<SecretKeyFactorySpi>;
    public constructor();
    protected engineGetKeySpec(param0: SecretKey, param1: Class<any>): KeySpec;
    protected engineGenerateSecret(param0: KeySpec): SecretKey;
    protected engineTranslateKey(param0: SecretKey): SecretKey;
}
