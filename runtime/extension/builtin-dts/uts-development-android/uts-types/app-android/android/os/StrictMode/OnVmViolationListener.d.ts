import Violation from '../../../android/os/strictmode/Violation';
import Class from '../../../java/lang/Class';
export default interface OnVmViolationListener {
    onVmViolation(param0: Violation): void;
}
