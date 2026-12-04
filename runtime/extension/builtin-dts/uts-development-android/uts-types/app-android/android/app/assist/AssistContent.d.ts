import Bundle from '../../../android/os/Bundle';
import Parcelable from '../../../android/os/Parcelable';
import Uri from '../../../android/net/Uri';
import Creator from '../../../android/os/Parcelable/Creator';
import Intent from '../../../android/content/Intent';
import Parcel from '../../../android/os/Parcel';
import ClipData from '../../../android/content/ClipData';
import Class from '../../../java/lang/Class';
export default class AssistContent implements Parcelable {
    public static class: Class<AssistContent>;
    public static CREATOR: Creator<any>;
    public constructor();
    public setWebUri(param0: Uri): void;
    public getClipData(): ClipData;
    public getExtras(): Bundle;
    public getStructuredData(): string;
    public setStructuredData(param0: string): void;
    public getIntent(): Intent;
    public describeContents(): number;
    public isAppProvidedIntent(): boolean;
    public setIntent(param0: Intent): void;
    public getWebUri(): Uri;
    public isAppProvidedWebUri(): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public setClipData(param0: ClipData): void;
}
