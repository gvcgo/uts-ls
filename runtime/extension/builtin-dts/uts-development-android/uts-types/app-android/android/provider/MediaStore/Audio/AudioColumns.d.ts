import MediaColumns from '../../../../android/provider/MediaStore/MediaColumns';
import Class from '../../../../java/lang/Class';
export default interface AudioColumns extends MediaColumns {
    static GENRE_KEY: string;
    static IS_PODCAST: string;
    static ALBUM_KEY: string;
    static IS_RECORDING: string;
    static ALBUM_ID: string;
    static BOOKMARK: string;
    static GENRE: string;
    static ARTIST_KEY: string;
    static GENRE_ID: string;
    static IS_NOTIFICATION: string;
    static IS_MUSIC: string;
    static ARTIST_ID: string;
    static IS_ALARM: string;
    static TITLE_KEY: string;
    static TRACK: string;
    static IS_AUDIOBOOK: string;
    static TITLE_RESOURCE_URI: string;
    static IS_RINGTONE: string;
    static YEAR: string;
}
