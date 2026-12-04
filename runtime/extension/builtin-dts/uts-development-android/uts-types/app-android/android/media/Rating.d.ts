import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class Rating implements Parcelable {
    public static class: Class<Rating>;
    public static RATING_5_STARS: number;
    public static CREATOR: Creator<any>;
    public static RATING_3_STARS: number;
    public static RATING_THUMB_UP_DOWN: number;
    public static RATING_PERCENTAGE: number;
    public static RATING_HEART: number;
    public static RATING_NONE: number;
    public static RATING_4_STARS: number;
    public toString(): string;
    public isRated(): boolean;
    public describeContents(): number;
    public getPercentRating(): number;
    public isThumbUp(): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hasHeart(): boolean;
    public getStarRating(): number;
    public getRatingStyle(): number;
    public static newUnratedRating(param0: number): Rating;
    public static newHeartRating(param0: boolean): Rating;
    public static newPercentageRating(param0: number): Rating;
    public static newStarRating(param0: number, param1: number): Rating;
    public static newThumbRating(param0: boolean): Rating;
}
