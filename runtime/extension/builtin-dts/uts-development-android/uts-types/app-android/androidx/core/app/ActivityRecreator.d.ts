import Handler from '../../../android/os/Handler';
import Class from '../../../java/lang/Class';
import Object from '../../../java/lang/Object';
import Field from '../../../java/lang/reflect/Field';
import Method from '../../../java/lang/reflect/Method';
import Activity from '../../../android/app/Activity';
export default class ActivityRecreator {
    public static class: Class<ActivityRecreator>;
    protected static performStopActivity3ParamsMethod: Method;
    protected static performStopActivity2ParamsMethod: Method;
    protected static tokenField: Field;
    protected static mainThreadField: Field;
    protected static activityThreadClass: Class<any>;
    protected static requestRelaunchActivityMethod: Method;
    public static recreate(param0: Activity): boolean;
    protected static queueOnStopIfNecessary(param0: Object, param1: number, param2: Activity): boolean;
}
