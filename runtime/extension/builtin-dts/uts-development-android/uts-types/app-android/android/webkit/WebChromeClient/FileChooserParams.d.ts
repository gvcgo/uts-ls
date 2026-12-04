import CharSequence from '../../../java/lang/CharSequence';
import Uri from '../../../android/net/Uri';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
export default class FileChooserParams {
    public static class: Class<FileChooserParams>;
    public static MODE_OPEN_MULTIPLE: number;
    public static MODE_SAVE: number;
    public static MODE_OPEN: number;
    public constructor();
    public getMode(): number;
    public getAcceptTypes(): string[];
    public isCaptureEnabled(): boolean;
    public getFilenameHint(): string;
    public getTitle(): CharSequence;
    public createIntent(): Intent;
    public static parseResult(param0: number, param1: Intent): Uri[];
}
