import Context from '../../android/content/Context';
import Bundle from '../../android/os/Bundle';
import Intent from '../../android/content/Intent';
import Class from '../../java/lang/Class';
import BroadcastReceiver from '../../android/content/BroadcastReceiver';
import AppWidgetManager from '../../android/appwidget/AppWidgetManager';
export default class AppWidgetProvider extends BroadcastReceiver {
    public static class: Class<AppWidgetProvider>;
    public constructor();
    public onReceive(param0: Context, param1: Intent): void;
    public onDeleted(param0: Context, param1: number[]): void;
    public onDisabled(param0: Context): void;
    public onUpdate(param0: Context, param1: AppWidgetManager, param2: number[]): void;
    public onAppWidgetOptionsChanged(param0: Context, param1: AppWidgetManager, param2: number, param3: Bundle): void;
    public onEnabled(param0: Context): void;
    public onRestored(param0: Context, param1: number[], param2: number[]): void;
}
