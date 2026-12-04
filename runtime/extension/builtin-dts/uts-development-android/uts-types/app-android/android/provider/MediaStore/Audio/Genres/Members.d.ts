import AudioColumns from '../../../../../android/provider/MediaStore/Audio/AudioColumns';
import Uri from '../../../../../android/net/Uri';
import Class from '../../../../../java/lang/Class';
export default class Members implements AudioColumns {
    public static class: Class<Members>;
    public static DEFAULT_SORT_ORDER: string;
    public static CONTENT_DIRECTORY: string;
    public static GENRE_ID: string;
    public static AUDIO_ID: string;
    public constructor();
    public static getContentUri(param0: string, param1: number): Uri;
}
