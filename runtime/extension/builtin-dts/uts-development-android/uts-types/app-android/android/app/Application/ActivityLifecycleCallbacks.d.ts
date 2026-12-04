import Bundle from '../../../android/os/Bundle';
import Class from '../../../java/lang/Class';
import Activity from '../../../android/app/Activity';
export default interface ActivityLifecycleCallbacks {
    onActivityPreStarted(param0: Activity): void;
    onActivitySaveInstanceState(param0: Activity, param1: Bundle): void;
    onActivityPostPaused(param0: Activity): void;
    onActivityPostStarted(param0: Activity): void;
    onActivityPostDestroyed(param0: Activity): void;
    onActivityCreated(param0: Activity, param1: Bundle): void;
    onActivityStarted(param0: Activity): void;
    onActivityPreDestroyed(param0: Activity): void;
    onActivityPostCreated(param0: Activity, param1: Bundle): void;
    onActivityPrePaused(param0: Activity): void;
    onActivityPreSaveInstanceState(param0: Activity, param1: Bundle): void;
    onActivityDestroyed(param0: Activity): void;
    onActivityPreResumed(param0: Activity): void;
    onActivityPostSaveInstanceState(param0: Activity, param1: Bundle): void;
    onActivityPostResumed(param0: Activity): void;
    onActivityResumed(param0: Activity): void;
    onActivityPostStopped(param0: Activity): void;
    onActivityStopped(param0: Activity): void;
    onActivityPaused(param0: Activity): void;
    onActivityPreStopped(param0: Activity): void;
    onActivityPreCreated(param0: Activity, param1: Bundle): void;
}
