import Bundle from '../../../../../android/os/Bundle';
import CharSequence from '../../../../../java/lang/CharSequence';
import Extender from '../../../../../androidx/core/app/NotificationCompat/Action/Extender';
import PendingIntent from '../../../../../android/app/PendingIntent';
import Action from '../../../../../android/app/Notification/Action';
import ArrayList from '../../../../../java/util/ArrayList';
import RemoteInput from '../../../../../androidx/core/app/RemoteInput';
import IconCompat from '../../../../../androidx/core/graphics/drawable/IconCompat';
import Action from '../../../../../androidx/core/app/NotificationCompat/Action';
import Class from '../../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: number, param1: CharSequence, param2: PendingIntent);
    public constructor(param0: Action);
    public constructor(param0: IconCompat, param1: CharSequence, param2: PendingIntent);
    public addExtras(param0: Bundle): Builder;
    public getExtras(): Bundle;
    public extend(param0: Extender): Builder;
    public build(): Action;
    public setShowsUserInterface(param0: boolean): Builder;
    public setAllowGeneratedReplies(param0: boolean): Builder;
    public addRemoteInput(param0: RemoteInput): Builder;
    public setSemanticAction(param0: number): Builder;
    public setContextual(param0: boolean): Builder;
    public static fromAndroidAction(param0: Action): Builder;
}
