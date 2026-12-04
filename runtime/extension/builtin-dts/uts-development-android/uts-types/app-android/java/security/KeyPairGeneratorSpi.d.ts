import SecureRandom from '../../java/security/SecureRandom';
import KeyPair from '../../java/security/KeyPair';
import Class from '../../java/lang/Class';
import AlgorithmParameterSpec from '../../java/security/spec/AlgorithmParameterSpec';
export default class KeyPairGeneratorSpi {
    public static class: Class<KeyPairGeneratorSpi>;
    public constructor();
    public generateKeyPair(): KeyPair;
    public initialize(param0: number, param1: SecureRandom): void;
    public initialize(param0: AlgorithmParameterSpec, param1: SecureRandom): void;
}
