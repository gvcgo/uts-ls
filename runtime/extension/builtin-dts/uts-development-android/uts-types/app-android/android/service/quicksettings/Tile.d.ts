import Parcelable from '../../../android/os/Parcelable';
import CharSequence from '../../../java/lang/CharSequence';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Icon from '../../../android/graphics/drawable/Icon';
import Parcel from '../../../android/os/Parcel';
export default class Tile implements Parcelable {
    public static class: Class<Tile>;
    public static STATE_INACTIVE: number;
    public static CREATOR: Creator<any>;
    public static STATE_UNAVAILABLE: number;
    public static STATE_ACTIVE: number;
    public constructor();
    public setSubtitle(param0: CharSequence): void;
    public setIcon(param0: Icon): void;
    public getIcon(): Icon;
    public describeContents(): number;
    public getSubtitle(): CharSequence;
    public getState(): number;
    public setLabel(param0: CharSequence): void;
    public setStateDescription(param0: CharSequence): void;
    public getLabel(): CharSequence;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getContentDescription(): CharSequence;
    public setContentDescription(param0: CharSequence): void;
    public updateTile(): void;
    public setState(param0: number): void;
    public getStateDescription(): CharSequence;
}
