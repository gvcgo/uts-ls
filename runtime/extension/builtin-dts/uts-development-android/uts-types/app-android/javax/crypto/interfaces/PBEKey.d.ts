import Class from '../../../java/lang/Class';
import SecretKey from '../../../javax/crypto/SecretKey';
export default interface PBEKey extends SecretKey {
    static serialVersionUID: number;
    getPassword(): string[];
    getSalt(): number[];
    getIterationCount(): number;
}
