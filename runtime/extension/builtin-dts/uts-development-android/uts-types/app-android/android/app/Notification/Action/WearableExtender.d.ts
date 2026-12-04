import Builder from '../../../../android/app/Notification/Action/Builder';
import CharSequence from '../../../../java/lang/CharSequence';
import Extender from '../../../../android/app/Notification/Action/Extender';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Action from '../../../../android/app/Notification/Action';
export default class WearableExtender implements Extender {
    public static class: Class<WearableExtender>;
    public constructor(param0: Action);
    public constructor();
    public setCancelLabel(param0: CharSequence): WearableExtender;
    public getHintDisplayActionInline(): boolean;
    public isAvailableOffline(): boolean;
    public getInProgressLabel(): CharSequence;
    public getConfirmLabel(): CharSequence;
    public clone(): WearableExtender;
    public setHintDisplayActionInline(param0: boolean): WearableExtender;
    public setAvailableOffline(param0: boolean): WearableExtender;
    public setConfirmLabel(param0: CharSequence): WearableExtender;
    public clone(): Object;
    public extend(param0: Builder): Builder;
    public getCancelLabel(): CharSequence;
    public setHintLaunchesActivity(param0: boolean): WearableExtender;
    public setInProgressLabel(param0: CharSequence): WearableExtender;
    public getHintLaunchesActivity(): boolean;
}
