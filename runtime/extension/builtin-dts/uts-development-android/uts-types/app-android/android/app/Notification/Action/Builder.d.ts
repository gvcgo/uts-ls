import Bundle from '../../../../android/os/Bundle';
import CharSequence from '../../../../java/lang/CharSequence';
import Extender from '../../../../android/app/Notification/Action/Extender';
import PendingIntent from '../../../../android/app/PendingIntent';
import Action from '../../../../android/app/Notification/Action';
import RemoteInput from '../../../../android/app/RemoteInput';
import Class from '../../../../java/lang/Class';
import Icon from '../../../../android/graphics/drawable/Icon';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: Icon, param1: CharSequence, param2: PendingIntent);
    public constructor(param0: number, param1: CharSequence, param2: PendingIntent);
    public constructor(param0: Action);
    public extend(param0: Extender): Builder;
    public build(): Action;
    public getExtras(): Bundle;
    public setAuthenticationRequired(param0: boolean): Builder;
    public addRemoteInput(param0: RemoteInput): Builder;
    public setSemanticAction(param0: number): Builder;
    public setAllowGeneratedReplies(param0: boolean): Builder;
    public setContextual(param0: boolean): Builder;
    public addExtras(param0: Bundle): Builder;
}
