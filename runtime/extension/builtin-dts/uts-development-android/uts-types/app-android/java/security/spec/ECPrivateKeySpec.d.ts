import KeySpec from '../../../java/security/spec/KeySpec';
import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
import ECParameterSpec from '../../../java/security/spec/ECParameterSpec';
export default class ECPrivateKeySpec implements KeySpec {
    public static class: Class<ECPrivateKeySpec>;
    public constructor(param0: BigInteger, param1: ECParameterSpec);
    public getParams(): ECParameterSpec;
    public getS(): BigInteger;
}
