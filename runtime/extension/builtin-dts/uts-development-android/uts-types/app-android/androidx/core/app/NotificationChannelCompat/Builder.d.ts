import CharSequence from '../../../../java/lang/CharSequence';
import Uri from '../../../../android/net/Uri';
import NotificationChannelCompat from '../../../../androidx/core/app/NotificationChannelCompat';
import AudioAttributes from '../../../../android/media/AudioAttributes';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string, param1: number);
    public setVibrationPattern(param0: number[]): Builder;
    public build(): NotificationChannelCompat;
    public setConversationId(param0: string, param1: string): Builder;
    public setVibrationEnabled(param0: boolean): Builder;
    public setName(param0: CharSequence): Builder;
    public setDescription(param0: string): Builder;
    public setLightColor(param0: number): Builder;
    public setGroup(param0: string): Builder;
    public setShowBadge(param0: boolean): Builder;
    public setSound(param0: Uri, param1: AudioAttributes): Builder;
    public setImportance(param0: number): Builder;
    public setLightsEnabled(param0: boolean): Builder;
}
