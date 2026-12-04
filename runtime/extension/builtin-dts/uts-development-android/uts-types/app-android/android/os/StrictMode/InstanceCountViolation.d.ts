import Class from '../../../java/lang/Class';
import Violation from '../../../android/os/strictmode/Violation';
export default class InstanceCountViolation extends Violation {
    public static class: Class<InstanceCountViolation>;
    public constructor();
    public getNumberOfInstances(): number;
}
