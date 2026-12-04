import Context from '../../android/content/Context';
import Bundle from '../../android/os/Bundle';
import AppWidgetHostView from '../../android/appwidget/AppWidgetHostView';
import Class from '../../java/lang/Class';
import Activity from '../../android/app/Activity';
import AppWidgetProviderInfo from '../../android/appwidget/AppWidgetProviderInfo';
export default class AppWidgetHost {
    public static class: Class<AppWidgetHost>;
    public constructor(param0: Context, param1: number);
    public getAppWidgetIds(): number[];
    public startAppWidgetConfigureActivityForResult(param0: Activity, param1: number, param2: number, param3: number, param4: Bundle): void;
    protected onProviderChanged(param0: number, param1: AppWidgetProviderInfo): void;
    public startListening(): void;
    public onAppWidgetRemoved(param0: number): void;
    public deleteAppWidgetId(param0: number): void;
    protected onProvidersChanged(): void;
    protected clearViews(): void;
    public stopListening(): void;
    public createView(param0: Context, param1: number, param2: AppWidgetProviderInfo): AppWidgetHostView;
    protected onCreateView(param0: Context, param1: number, param2: AppWidgetProviderInfo): AppWidgetHostView;
    public allocateAppWidgetId(): number;
    public deleteHost(): void;
    public static deleteAllHosts(): void;
}
