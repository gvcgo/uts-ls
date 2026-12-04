import Builder from '../../../android/app/Notification/BubbleMetadata/Builder';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import PendingIntent from '../../../android/app/PendingIntent';
import Icon from '../../../android/graphics/drawable/Icon';
import Parcel from '../../../android/os/Parcel';
export default class BubbleMetadata implements Parcelable {
    public static class: Class<BubbleMetadata>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public getDesiredHeightResId(): number;
    public getIcon(): Icon;
    public getAutoExpandBubble(): boolean;
    public isNotificationSuppressed(): boolean;
    public describeContents(): number;
    public getDeleteIntent(): PendingIntent;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getDesiredHeight(): number;
    public isBubbleSuppressed(): boolean;
    public getShortcutId(): string;
    public getIntent(): PendingIntent;
    public isBubbleSuppressable(): boolean;
}
