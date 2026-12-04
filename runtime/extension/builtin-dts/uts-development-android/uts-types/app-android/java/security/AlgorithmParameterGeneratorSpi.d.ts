import SecureRandom from '../../java/security/SecureRandom';
import Class from '../../java/lang/Class';
import AlgorithmParameterSpec from '../../java/security/spec/AlgorithmParameterSpec';
import AlgorithmParameters from '../../java/security/AlgorithmParameters';
export default class AlgorithmParameterGeneratorSpi {
    public static class: Class<AlgorithmParameterGeneratorSpi>;
    public constructor();
    protected engineInit(param0: AlgorithmParameterSpec, param1: SecureRandom): void;
    protected engineInit(param0: number, param1: SecureRandom): void;
    protected engineGenerateParameters(): AlgorithmParameters;
}
