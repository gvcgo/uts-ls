import Builder from '../../android/security/KeyPairGeneratorSpec/Builder';
import Context from '../../android/content/Context';
import X500Principal from '../../javax/security/auth/x500/X500Principal';
import Date from '../../java/util/Date';
import BigInteger from '../../java/math/BigInteger';
import Class from '../../java/lang/Class';
import AlgorithmParameterSpec from '../../java/security/spec/AlgorithmParameterSpec';
export default class KeyPairGeneratorSpec implements AlgorithmParameterSpec {
    public static class: Class<KeyPairGeneratorSpec>;
    static Builder: typeof Builder;
    public constructor();
    public getSerialNumber(): BigInteger;
    public getEndDate(): Date;
    public isEncryptionRequired(): boolean;
    public getKeySize(): number;
    public getStartDate(): Date;
    public getContext(): Context;
    public getSubjectDN(): X500Principal;
    public getAlgorithmParameterSpec(): AlgorithmParameterSpec;
    public getKeystoreAlias(): string;
    public getKeyType(): string;
}
