import BaseColumns from '../../../../android/provider/BaseColumns';
import Class from '../../../../java/lang/Class';
import DataColumnsWithJoins from '../../../../android/provider/ContactsContract/DataColumnsWithJoins';
export default class Photo implements BaseColumns, DataColumnsWithJoins {
    public static class: Class<Photo>;
    public static PHOTO: string;
    public static PHOTO_FILE_ID: string;
    public static DISPLAY_PHOTO: string;
    public static CONTENT_DIRECTORY: string;
}
