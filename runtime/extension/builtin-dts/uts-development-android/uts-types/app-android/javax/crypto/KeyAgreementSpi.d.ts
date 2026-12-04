import Key from '../../java/security/Key';
import SecureRandom from '../../java/security/SecureRandom';
import Class from '../../java/lang/Class';
import SecretKey from '../../javax/crypto/SecretKey';
import AlgorithmParameterSpec from '../../java/security/spec/AlgorithmParameterSpec';
export default class KeyAgreementSpi {
    public static class: Class<KeyAgreementSpi>;
    public constructor();
    protected engineDoPhase(param0: Key, param1: boolean): Key;
    protected engineGenerateSecret(param0: string): SecretKey;
    protected engineInit(param0: Key, param1: AlgorithmParameterSpec, param2: SecureRandom): void;
    protected engineGenerateSecret(): number[];
    protected engineInit(param0: Key, param1: SecureRandom): void;
    protected engineGenerateSecret(param0: number[], param1: number): number;
}
