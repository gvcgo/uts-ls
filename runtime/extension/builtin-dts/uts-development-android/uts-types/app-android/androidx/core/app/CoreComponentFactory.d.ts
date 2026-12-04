import CompatWrapped from '../../../androidx/core/app/CoreComponentFactory/CompatWrapped';
import Service from '../../../android/app/Service';
import Intent from '../../../android/content/Intent';
import ContentProvider from '../../../android/content/ContentProvider';
import BroadcastReceiver from '../../../android/content/BroadcastReceiver';
import Application from '../../../android/app/Application';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ClassLoader from '../../../java/lang/ClassLoader';
import Activity from '../../../android/app/Activity';
import AppComponentFactory from '../../../android/app/AppComponentFactory';
export default class CoreComponentFactory extends AppComponentFactory {
    public static class: Class<CoreComponentFactory>;
    static CompatWrapped: typeof CompatWrapped;
    public constructor();
    public instantiateService(param0: ClassLoader, param1: string, param2: Intent): Service;
    public instantiateApplication(param0: ClassLoader, param1: string): Application;
    public instantiateProvider(param0: ClassLoader, param1: string): ContentProvider;
    public instantiateActivity(param0: ClassLoader, param1: string, param2: Intent): Activity;
    public instantiateReceiver(param0: ClassLoader, param1: string, param2: Intent): BroadcastReceiver;
    public static checkCompatWrapper<T>(param0: Object): Object;
}
