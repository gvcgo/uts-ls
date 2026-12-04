import Violation from '../../../android/os/strictmode/Violation';
import Class from '../../../java/lang/Class';
export default interface OnThreadViolationListener {
    onThreadViolation(param0: Violation): void;
}
