import Application from '../../android/app/Application';
import Service from '../../android/app/Service';
import Intent from '../../android/content/Intent';
import Class from '../../java/lang/Class';
import ClassLoader from '../../java/lang/ClassLoader';
import ApplicationInfo from '../../android/content/pm/ApplicationInfo';
import ContentProvider from '../../android/content/ContentProvider';
import Activity from '../../android/app/Activity';
import BroadcastReceiver from '../../android/content/BroadcastReceiver';
export default class AppComponentFactory {
    public static class: Class<AppComponentFactory>;
    public constructor();
    public instantiateService(param0: ClassLoader, param1: string, param2: Intent): Service;
    public instantiateClassLoader(param0: ClassLoader, param1: ApplicationInfo): ClassLoader;
    public instantiateApplication(param0: ClassLoader, param1: string): Application;
    public instantiateProvider(param0: ClassLoader, param1: string): ContentProvider;
    public instantiateActivity(param0: ClassLoader, param1: string, param2: Intent): Activity;
    public instantiateReceiver(param0: ClassLoader, param1: string, param2: Intent): BroadcastReceiver;
}
