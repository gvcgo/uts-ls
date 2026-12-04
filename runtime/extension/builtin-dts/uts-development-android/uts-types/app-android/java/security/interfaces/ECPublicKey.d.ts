import ECKey from '../../../java/security/interfaces/ECKey';
import ECPoint from '../../../java/security/spec/ECPoint';
import Class from '../../../java/lang/Class';
import PublicKey from '../../../java/security/PublicKey';
export default interface ECPublicKey extends PublicKey, ECKey {
    static serialVersionUID: number;
    getW(): ECPoint;
}
