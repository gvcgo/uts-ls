import KeySpec from '../../../java/security/spec/KeySpec';
import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
export default class DSAPrivateKeySpec implements KeySpec {
    public static class: Class<DSAPrivateKeySpec>;
    public constructor(param0: BigInteger, param1: BigInteger, param2: BigInteger, param3: BigInteger);
    public getQ(): BigInteger;
    public getP(): BigInteger;
    public getG(): BigInteger;
    public getX(): BigInteger;
}
