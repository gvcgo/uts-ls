import KeySpec from '../../../java/security/spec/KeySpec';
import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
export default class DHPublicKeySpec implements KeySpec {
    public static class: Class<DHPublicKeySpec>;
    public constructor(param0: BigInteger, param1: BigInteger, param2: BigInteger);
    public getY(): BigInteger;
    public getP(): BigInteger;
    public getG(): BigInteger;
}
