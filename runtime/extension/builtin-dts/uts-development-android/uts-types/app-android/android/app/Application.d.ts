import ComponentCallbacks2 from '../../android/content/ComponentCallbacks2';
import ActivityLifecycleCallbacks from '../../android/app/Application/ActivityLifecycleCallbacks';
import OnProvideAssistDataListener from '../../android/app/Application/OnProvideAssistDataListener';
import Configuration from '../../android/content/res/Configuration';
import ComponentCallbacks from '../../android/content/ComponentCallbacks';
import Class from '../../java/lang/Class';
import ContextWrapper from '../../android/content/ContextWrapper';
export default class Application extends ContextWrapper implements ComponentCallbacks2 {
    public static class: Class<Application>;
    static OnProvideAssistDataListener: typeof OnProvideAssistDataListener;
    static ActivityLifecycleCallbacks: typeof ActivityLifecycleCallbacks;
    public constructor();
    public onLowMemory(): void;
    public registerComponentCallbacks(param0: ComponentCallbacks): void;
    public onCreate(): void;
    public onConfigurationChanged(param0: Configuration): void;
    public unregisterActivityLifecycleCallbacks(param0: ActivityLifecycleCallbacks): void;
    public unregisterOnProvideAssistDataListener(param0: OnProvideAssistDataListener): void;
    public registerActivityLifecycleCallbacks(param0: ActivityLifecycleCallbacks): void;
    public onTerminate(): void;
    public unregisterComponentCallbacks(param0: ComponentCallbacks): void;
    public onTrimMemory(param0: number): void;
    public registerOnProvideAssistDataListener(param0: OnProvideAssistDataListener): void;
    public static getProcessName(): string;
}
