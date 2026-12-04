import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import Violation from '../../../android/os/strictmode/Violation';
export default class UnsafeIntentLaunchViolation extends Violation {
    public static class: Class<UnsafeIntentLaunchViolation>;
    public constructor(param0: Intent);
    public getIntent(): Intent;
}
