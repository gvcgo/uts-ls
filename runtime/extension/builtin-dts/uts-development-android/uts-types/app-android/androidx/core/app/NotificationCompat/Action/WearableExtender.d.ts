import CharSequence from '../../../../../java/lang/CharSequence';
import Builder from '../../../../../androidx/core/app/NotificationCompat/Action/Builder';
import Action from '../../../../../androidx/core/app/NotificationCompat/Action';
import Extender from '../../../../../androidx/core/app/NotificationCompat/Action/Extender';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class WearableExtender implements Extender {
    public static class: Class<WearableExtender>;
    public constructor(param0: Action);
    public constructor();
    public setHintLaunchesActivity(param0: boolean): WearableExtender;
    public getConfirmLabel(): CharSequence;
    public clone(): Object;
    public getCancelLabel(): CharSequence;
    public getHintLaunchesActivity(): boolean;
    public getHintDisplayActionInline(): boolean;
    public isAvailableOffline(): boolean;
    public extend(param0: Builder): Builder;
    public clone(): WearableExtender;
    public setConfirmLabel(param0: CharSequence): WearableExtender;
    public setHintDisplayActionInline(param0: boolean): WearableExtender;
    public getInProgressLabel(): CharSequence;
    public setInProgressLabel(param0: CharSequence): WearableExtender;
    public setAvailableOffline(param0: boolean): WearableExtender;
    public setCancelLabel(param0: CharSequence): WearableExtender;
}
