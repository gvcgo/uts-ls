import Key from '../../java/security/Key';
import Destroyable from '../../javax/security/auth/Destroyable';
import Class from '../../java/lang/Class';
export default interface PrivateKey extends Key, Destroyable {
    static serialVersionUID: number;
}
