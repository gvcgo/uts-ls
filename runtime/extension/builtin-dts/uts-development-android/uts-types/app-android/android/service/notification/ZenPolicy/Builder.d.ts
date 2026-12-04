import ZenPolicy from '../../../../android/service/notification/ZenPolicy';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public showInAmbientDisplay(param0: boolean): Builder;
    public allowEvents(param0: boolean): Builder;
    public showStatusBarIcons(param0: boolean): Builder;
    public hideAllVisualEffects(): Builder;
    public allowCalls(param0: number): Builder;
    public build(): ZenPolicy;
    public disallowAllSounds(): Builder;
    public allowSystem(param0: boolean): Builder;
    public showPeeking(param0: boolean): Builder;
    public showBadges(param0: boolean): Builder;
    public allowAllSounds(): Builder;
    public allowMessages(param0: number): Builder;
    public showFullScreenIntent(param0: boolean): Builder;
    public allowAlarms(param0: boolean): Builder;
    public showLights(param0: boolean): Builder;
    public showAllVisualEffects(): Builder;
    public allowReminders(param0: boolean): Builder;
    public allowConversations(param0: number): Builder;
    public showInNotificationList(param0: boolean): Builder;
    public allowMedia(param0: boolean): Builder;
    public allowRepeatCallers(param0: boolean): Builder;
}
