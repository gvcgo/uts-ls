import Parcelable from '../../../../android/os/Parcelable';
import Media from '../../../../com/dmcbig/mediapicker/entity/Media';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
import ArrayList from '../../../../java/util/ArrayList';
export default class Folder implements Parcelable {
    public static class: Class<Folder>;
    public name: string;
    public count: number;
    public medias: ArrayList<any>;
    public static CREATOR: Creator<any>;
    public constructor(param0: string);
    protected constructor(param0: Parcel);
    public addMedias(param0: Media): void;
    public getMedias(): ArrayList<any>;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
