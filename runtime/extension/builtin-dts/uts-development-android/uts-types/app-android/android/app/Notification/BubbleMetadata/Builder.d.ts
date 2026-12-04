import Class from '../../../../java/lang/Class';
import PendingIntent from '../../../../android/app/PendingIntent';
import Icon from '../../../../android/graphics/drawable/Icon';
import BubbleMetadata from '../../../../android/app/Notification/BubbleMetadata';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public constructor(param0: string);
    public constructor(param0: PendingIntent, param1: Icon);
    public setIcon(param0: Icon): Builder;
    public setSuppressableBubble(param0: boolean): Builder;
    public setIntent(param0: PendingIntent): Builder;
    public build(): BubbleMetadata;
    public setDesiredHeight(param0: number): Builder;
    public setDeleteIntent(param0: PendingIntent): Builder;
    public setSuppressNotification(param0: boolean): Builder;
    public setAutoExpandBubble(param0: boolean): Builder;
    public setDesiredHeightResId(param0: number): Builder;
}
