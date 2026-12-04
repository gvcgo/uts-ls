import AudioColumns from '../../../../../android/provider/MediaStore/Audio/AudioColumns';
import ContentResolver from '../../../../../android/content/ContentResolver';
import Uri from '../../../../../android/net/Uri';
import Class from '../../../../../java/lang/Class';
export default class Members implements AudioColumns {
    public static class: Class<Members>;
    public static DEFAULT_SORT_ORDER: string;
    public static PLAYLIST_ID: string;
    public static _ID: string;
    public static CONTENT_DIRECTORY: string;
    public static PLAY_ORDER: string;
    public static AUDIO_ID: string;
    public constructor();
    public static getContentUri(param0: string, param1: number): Uri;
    public static moveItem(param0: ContentResolver, param1: number, param2: number, param3: number): boolean;
}
