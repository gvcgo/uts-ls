import Context from '../../../../android/content/Context';
import Bundle from '../../../../android/os/Bundle';
import Parcelable from '../../../../android/os/Parcelable';
import ShortcutInfo from '../../../../android/content/pm/ShortcutInfo';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import AppWidgetProviderInfo from '../../../../android/appwidget/AppWidgetProviderInfo';
import Parcel from '../../../../android/os/Parcel';
export default class PinItemRequest implements Parcelable {
    public static class: Class<PinItemRequest>;
    public static CREATOR: Creator<any>;
    public static REQUEST_TYPE_SHORTCUT: number;
    public static REQUEST_TYPE_APPWIDGET: number;
    public constructor();
    public getAppWidgetProviderInfo(param0: Context): AppWidgetProviderInfo;
    public isValid(): boolean;
    public getExtras(): Bundle;
    public accept(param0: Bundle): boolean;
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getShortcutInfo(): ShortcutInfo;
    public getRequestType(): number;
    public accept(): boolean;
}
