import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
export default interface RSAKey {
    getModulus(): BigInteger;
}
