import CharSequence from '../../../../java/lang/CharSequence';
import Class from '../../../../java/lang/Class';
import EditorInfo from '../../../../android/view/inputmethod/EditorInfo';
export default class EditorInfoCompat {
    public static class: Class<EditorInfoCompat>;
    public static IME_FLAG_NO_PERSONALIZED_LEARNING: number;
    public static IME_FLAG_FORCE_ASCII: number;
    public static MAX_INITIAL_SELECTION_LENGTH: number;
    public static MEMORY_EFFICIENT_TEXT_LENGTH: number;
    public constructor();
    public static setInitialSurroundingText(param0: EditorInfo, param1: CharSequence): void;
    public static getInitialSelectedText(param0: EditorInfo, param1: number): CharSequence;
    public static setContentMimeTypes(param0: EditorInfo, param1: string[]): void;
    public static getContentMimeTypes(param0: EditorInfo): string[];
    public static getInitialTextBeforeCursor(param0: EditorInfo, param1: number, param2: number): CharSequence;
    public static setInitialSurroundingSubText(param0: EditorInfo, param1: CharSequence, param2: number): void;
    public static getInitialTextAfterCursor(param0: EditorInfo, param1: number, param2: number): CharSequence;
    public static getProtocol(param0: EditorInfo): number;
}
