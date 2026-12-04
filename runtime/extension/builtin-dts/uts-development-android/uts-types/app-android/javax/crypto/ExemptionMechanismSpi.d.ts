import Key from '../../java/security/Key';
import Class from '../../java/lang/Class';
import AlgorithmParameterSpec from '../../java/security/spec/AlgorithmParameterSpec';
import AlgorithmParameters from '../../java/security/AlgorithmParameters';
export default class ExemptionMechanismSpi {
    public static class: Class<ExemptionMechanismSpi>;
    public constructor();
    protected engineInit(param0: Key): void;
    protected engineInit(param0: Key, param1: AlgorithmParameterSpec): void;
    protected engineGetOutputSize(param0: number): number;
    protected engineGenExemptionBlob(param0: number[], param1: number): number;
    protected engineGenExemptionBlob(): number[];
    protected engineInit(param0: Key, param1: AlgorithmParameters): void;
}
