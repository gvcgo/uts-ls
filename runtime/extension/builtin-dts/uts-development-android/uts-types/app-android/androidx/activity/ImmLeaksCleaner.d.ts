import Class from '../../java/lang/Class';
import Field from '../../java/lang/reflect/Field';
import Activity from '../../android/app/Activity';
export default class ImmLeaksCleaner implements androidx.lifecycle.LifecycleEventObserver {
    public static class: Class<ImmLeaksCleaner>;
    public constructor(param0: Activity);
    public onStateChanged(param0: androidx.lifecycle.LifecycleOwner, param1: androidx.lifecycle.Lifecycle.Event): void;
}
