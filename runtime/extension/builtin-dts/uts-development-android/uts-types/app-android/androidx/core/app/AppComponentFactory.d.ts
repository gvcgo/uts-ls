import Application from '../../../android/app/Application';
import Service from '../../../android/app/Service';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import ClassLoader from '../../../java/lang/ClassLoader';
import BroadcastReceiver from '../../../android/content/BroadcastReceiver';
import ContentProvider from '../../../android/content/ContentProvider';
import Activity from '../../../android/app/Activity';
import AppComponentFactory from '../../../android/app/AppComponentFactory';
export default class AppComponentFactory extends AppComponentFactory {
    public static class: Class<AppComponentFactory>;
    public constructor();
    public instantiateReceiverCompat(param0: ClassLoader, param1: string, param2: Intent): BroadcastReceiver;
    public instantiateProviderCompat(param0: ClassLoader, param1: string): ContentProvider;
    public instantiateService(param0: ClassLoader, param1: string, param2: Intent): Service;
    public instantiateServiceCompat(param0: ClassLoader, param1: string, param2: Intent): Service;
    public instantiateApplication(param0: ClassLoader, param1: string): Application;
    public instantiateProvider(param0: ClassLoader, param1: string): ContentProvider;
    public instantiateActivity(param0: ClassLoader, param1: string, param2: Intent): Activity;
    public instantiateReceiver(param0: ClassLoader, param1: string, param2: Intent): BroadcastReceiver;
    public instantiateApplicationCompat(param0: ClassLoader, param1: string): Application;
    public instantiateActivityCompat(param0: ClassLoader, param1: string, param2: Intent): Activity;
}
