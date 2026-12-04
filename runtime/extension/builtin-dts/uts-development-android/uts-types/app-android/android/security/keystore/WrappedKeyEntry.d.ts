import Entry from '../../../java/security/KeyStore/Entry';
import Class from '../../../java/lang/Class';
import AlgorithmParameterSpec from '../../../java/security/spec/AlgorithmParameterSpec';
export default class WrappedKeyEntry implements Entry {
    public static class: Class<WrappedKeyEntry>;
    public constructor(param0: number[], param1: string, param2: string, param3: AlgorithmParameterSpec);
    public getTransformation(): string;
    public getWrappingKeyAlias(): string;
    public getWrappedKeyBytes(): number[];
    public getAlgorithmParameterSpec(): AlgorithmParameterSpec;
}
