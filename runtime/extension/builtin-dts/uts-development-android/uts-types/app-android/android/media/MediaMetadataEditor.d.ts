import Bitmap from '../../android/graphics/Bitmap';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class MediaMetadataEditor {
    public static class: Class<MediaMetadataEditor>;
    public static RATING_KEY_BY_USER: number;
    public static RATING_KEY_BY_OTHERS: number;
    public static BITMAP_KEY_ARTWORK: number;
    public constructor();
    public apply(): void;
    public getEditableKeys(): number[];
    public getLong(param0: number, param1: number): number;
    public getBitmap(param0: number, param1: Bitmap): Bitmap;
    public putString(param0: number, param1: string): MediaMetadataEditor;
    public putObject(param0: number, param1: Object): MediaMetadataEditor;
    public putBitmap(param0: number, param1: Bitmap): MediaMetadataEditor;
    public addEditableKey(param0: number): void;
    public getString(param0: number, param1: string): string;
    public removeEditableKeys(): void;
    public putLong(param0: number, param1: number): MediaMetadataEditor;
    public getObject(param0: number, param1: Object): Object;
    public clear(): void;
}
