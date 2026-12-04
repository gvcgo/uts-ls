import CompletionInfo from '../../../android/view/inputmethod/CompletionInfo';
import Rect from '../../../android/graphics/Rect';
import KeyEvent from '../../../android/view/KeyEvent';
import Bundle from '../../../android/os/Bundle';
import ExtractedText from '../../../android/view/inputmethod/ExtractedText';
import CursorAnchorInfo from '../../../android/view/inputmethod/CursorAnchorInfo';
import EventCallback from '../../../android/view/inputmethod/InputMethodSession/EventCallback';
import MotionEvent from '../../../android/view/MotionEvent';
import Class from '../../../java/lang/Class';
export default interface InputMethodSession {
    static EventCallback: typeof EventCallback;
    updateSelection(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number): void;
    dispatchGenericMotionEvent(param0: number, param1: MotionEvent, param2: EventCallback): void;
    finishInput(): void;
    updateCursorAnchorInfo(param0: CursorAnchorInfo): void;
    updateExtractedText(param0: number, param1: ExtractedText): void;
    displayCompletions(param0: CompletionInfo[]): void;
    dispatchKeyEvent(param0: number, param1: KeyEvent, param2: EventCallback): void;
    appPrivateCommand(param0: string, param1: Bundle): void;
    toggleSoftInput(param0: number, param1: number): void;
    viewClicked(param0: boolean): void;
    dispatchTrackballEvent(param0: number, param1: MotionEvent, param2: EventCallback): void;
    updateCursor(param0: Rect): void;
}
