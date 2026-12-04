import List from '../../../java/util/List';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class TvContentRating {
    public static class: Class<TvContentRating>;
    public static UNRATED: TvContentRating;
    public getMainRating(): string;
    public equals(param0: Object): boolean;
    public getRatingSystem(): string;
    public getSubRatings(): List<any>;
    public flattenToString(): string;
    public contains(param0: TvContentRating): boolean;
    public getDomain(): string;
    public hashCode(): number;
    public static unflattenFromString(param0: string): TvContentRating;
    public static createRating(param0: string, param1: string, param2: string, param3: string[]): TvContentRating;
}
