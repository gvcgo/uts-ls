import Throwable from '../../../java/lang/Throwable';
import Class from '../../../java/lang/Class';
import Violation from '../../../android/os/strictmode/Violation';
export default class IncorrectContextUseViolation extends Violation {
    public static class: Class<IncorrectContextUseViolation>;
    public constructor(param0: string, param1: Throwable);
}
