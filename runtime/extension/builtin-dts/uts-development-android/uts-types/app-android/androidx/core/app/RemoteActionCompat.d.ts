import VersionedParcelable from '../../../androidx/versionedparcelable/VersionedParcelable';
import CharSequence from '../../../java/lang/CharSequence';
import RemoteAction from '../../../android/app/RemoteAction';
import IconCompat from '../../../androidx/core/graphics/drawable/IconCompat';
import Class from '../../../java/lang/Class';
import PendingIntent from '../../../android/app/PendingIntent';
export default class RemoteActionCompat implements VersionedParcelable {
    public static class: Class<RemoteActionCompat>;
    public mActionIntent: PendingIntent;
    public mTitle: CharSequence;
    public mIcon: IconCompat;
    public mEnabled: boolean;
    public mShouldShowIcon: boolean;
    public mContentDescription: CharSequence;
    public constructor(param0: IconCompat, param1: CharSequence, param2: CharSequence, param3: PendingIntent);
    public constructor(param0: RemoteActionCompat);
    public constructor();
    public toRemoteAction(): RemoteAction;
    public setShouldShowIcon(param0: boolean): void;
    public getActionIntent(): PendingIntent;
    public isEnabled(): boolean;
    public setEnabled(param0: boolean): void;
    public shouldShowIcon(): boolean;
    public getIcon(): IconCompat;
    public getTitle(): CharSequence;
    public getContentDescription(): CharSequence;
    public static createFromRemoteAction(param0: RemoteAction): RemoteActionCompat;
}
