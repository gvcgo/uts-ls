import CharSequence from '../../../../java/lang/CharSequence';
import Class from '../../../../java/lang/Class';
import NotificationChannelGroupCompat from '../../../../androidx/core/app/NotificationChannelGroupCompat';
export default class Builder {
    public static class: Class<Builder>;
    public mGroup: NotificationChannelGroupCompat;
    public constructor(param0: string);
    public setName(param0: CharSequence): Builder;
    public setDescription(param0: string): Builder;
    public build(): NotificationChannelGroupCompat;
}
