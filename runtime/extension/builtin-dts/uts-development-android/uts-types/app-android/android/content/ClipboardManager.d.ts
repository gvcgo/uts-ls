import ClipData from '../../android/content/ClipData';
import CharSequence from '../../java/lang/CharSequence';
import OnPrimaryClipChangedListener from '../../android/content/ClipboardManager/OnPrimaryClipChangedListener';
import ClipDescription from '../../android/content/ClipDescription';
import Class from '../../java/lang/Class';
import ClipboardManager from '../../android/text/ClipboardManager';
export default class ClipboardManager extends ClipboardManager {
    public static class: Class<ClipboardManager>;
    static OnPrimaryClipChangedListener: typeof OnPrimaryClipChangedListener;
    public constructor();
    public setPrimaryClip(param0: ClipData): void;
    public clearPrimaryClip(): void;
    public getText(): CharSequence;
    public getPrimaryClipDescription(): ClipDescription;
    public getPrimaryClip(): ClipData;
    public hasPrimaryClip(): boolean;
    public addPrimaryClipChangedListener(param0: OnPrimaryClipChangedListener): void;
    public setText(param0: CharSequence): void;
    public hasText(): boolean;
    public removePrimaryClipChangedListener(param0: OnPrimaryClipChangedListener): void;
}
