import Builder from '../../../../androidx/core/app/NotificationCompat/BubbleMetadata/Builder';
import IconCompat from '../../../../androidx/core/graphics/drawable/IconCompat';
import Class from '../../../../java/lang/Class';
import PendingIntent from '../../../../android/app/PendingIntent';
import 1 from '../../../../androidx/core/app/NotificationCompat/1';
import BubbleMetadata from '../../../../android/app/Notification/BubbleMetadata';
export default class BubbleMetadata {
    public static class: Class<BubbleMetadata>;
    static Builder: typeof Builder;
    public constructor(param0: PendingIntent, param1: PendingIntent, param2: IconCompat, param3: number, param4: number, param5: number, param6: string, param7: any);
    public getAutoExpandBubble(): boolean;
    public isNotificationSuppressed(): boolean;
    public getShortcutId(): string;
    public getIntent(): PendingIntent;
    public getDesiredHeightResId(): number;
    public setFlags(param0: number): void;
    public getIcon(): IconCompat;
    public getDeleteIntent(): PendingIntent;
    public getDesiredHeight(): number;
    public static fromPlatform(param0: BubbleMetadata): BubbleMetadata;
    public static toPlatform(param0: BubbleMetadata): BubbleMetadata;
}
