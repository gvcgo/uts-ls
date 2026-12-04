import Context from '../../../android/content/Context';
import X500Principal from '../../../javax/security/auth/x500/X500Principal';
import Date from '../../../java/util/Date';
import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
import AlgorithmParameterSpec from '../../../java/security/spec/AlgorithmParameterSpec';
import KeyPairGeneratorSpec from '../../../android/security/KeyPairGeneratorSpec';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: Context);
    public setAlgorithmParameterSpec(param0: AlgorithmParameterSpec): Builder;
    public setStartDate(param0: Date): Builder;
    public setEndDate(param0: Date): Builder;
    public setSubject(param0: X500Principal): Builder;
    public setKeyType(param0: string): Builder;
    public setEncryptionRequired(): Builder;
    public setKeySize(param0: number): Builder;
    public build(): KeyPairGeneratorSpec;
    public setAlias(param0: string): Builder;
    public setSerialNumber(param0: BigInteger): Builder;
}
