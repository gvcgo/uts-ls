import MediaColumns from '../../../../android/provider/MediaStore/MediaColumns';
import Class from '../../../../java/lang/Class';
export default interface VideoColumns extends MediaColumns {
    static COLOR_TRANSFER: string;
    static TAGS: string;
    static COLOR_RANGE: string;
    static LANGUAGE: string;
    static LONGITUDE: string;
    static MINI_THUMB_MAGIC: string;
    static DESCRIPTION: string;
    static CATEGORY: string;
    static COLOR_STANDARD: string;
    static IS_PRIVATE: string;
    static BOOKMARK: string;
    static LATITUDE: string;
}
