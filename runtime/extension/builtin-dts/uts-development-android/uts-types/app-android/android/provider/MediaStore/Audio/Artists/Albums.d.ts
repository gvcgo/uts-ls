import BaseColumns from '../../../../../android/provider/BaseColumns';
import Uri from '../../../../../android/net/Uri';
import Class from '../../../../../java/lang/Class';
import AlbumColumns from '../../../../../android/provider/MediaStore/Audio/AlbumColumns';
export default class Albums implements BaseColumns, AlbumColumns {
    public static class: Class<Albums>;
    public constructor();
    public static getContentUri(param0: string, param1: number): Uri;
}
