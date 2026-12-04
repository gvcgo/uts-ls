import DHKey from '../../../javax/crypto/interfaces/DHKey';
import PrivateKey from '../../../java/security/PrivateKey';
import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
export default interface DHPrivateKey extends DHKey, PrivateKey {
    static serialVersionUID: number;
    getX(): BigInteger;
}
