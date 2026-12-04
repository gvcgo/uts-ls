import SecureRandom from '../../../java/security/SecureRandom';
import Class from '../../../java/lang/Class';
import DSAParams from '../../../java/security/interfaces/DSAParams';
export default interface DSAKeyPairGenerator {
    initialize(param0: number, param1: boolean, param2: SecureRandom): void;
    initialize(param0: DSAParams, param1: SecureRandom): void;
}
