import DHKey from '../../../javax/crypto/interfaces/DHKey';
import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
import PublicKey from '../../../java/security/PublicKey';
export default interface DHPublicKey extends DHKey, PublicKey {
    static serialVersionUID: number;
    getY(): BigInteger;
}
