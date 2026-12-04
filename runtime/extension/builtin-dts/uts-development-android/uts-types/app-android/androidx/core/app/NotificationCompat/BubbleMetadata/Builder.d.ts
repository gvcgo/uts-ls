import IconCompat from '../../../../../androidx/core/graphics/drawable/IconCompat';
import BubbleMetadata from '../../../../../androidx/core/app/NotificationCompat/BubbleMetadata';
import Class from '../../../../../java/lang/Class';
import PendingIntent from '../../../../../android/app/PendingIntent';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: PendingIntent, param1: IconCompat);
    public constructor();
    public constructor(param0: string);
    public setIntent(param0: PendingIntent): Builder;
    public setDeleteIntent(param0: PendingIntent): Builder;
    public setDesiredHeight(param0: number): Builder;
    public setAutoExpandBubble(param0: boolean): Builder;
    public setSuppressNotification(param0: boolean): Builder;
    public build(): BubbleMetadata;
    public setIcon(param0: IconCompat): Builder;
    public setDesiredHeightResId(param0: number): Builder;
}
