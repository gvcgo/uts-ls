import Class from '../../../java/lang/Class';
import DSAParams from '../../../java/security/interfaces/DSAParams';
export default interface DSAKey {
    getParams(): DSAParams;
}
