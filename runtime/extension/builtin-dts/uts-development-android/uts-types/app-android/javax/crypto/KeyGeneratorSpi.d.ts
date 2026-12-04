import SecureRandom from '../../java/security/SecureRandom';
import Class from '../../java/lang/Class';
import AlgorithmParameterSpec from '../../java/security/spec/AlgorithmParameterSpec';
import SecretKey from '../../javax/crypto/SecretKey';
export default class KeyGeneratorSpi {
    public static class: Class<KeyGeneratorSpi>;
    public constructor();
    protected engineInit(param0: AlgorithmParameterSpec, param1: SecureRandom): void;
    protected engineGenerateKey(): SecretKey;
    protected engineInit(param0: SecureRandom): void;
    protected engineInit(param0: number, param1: SecureRandom): void;
}
