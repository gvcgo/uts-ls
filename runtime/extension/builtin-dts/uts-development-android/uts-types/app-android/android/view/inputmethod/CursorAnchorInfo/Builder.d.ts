import CharSequence from '../../../../java/lang/CharSequence';
import Class from '../../../../java/lang/Class';
import CursorAnchorInfo from '../../../../android/view/inputmethod/CursorAnchorInfo';
import Matrix from '../../../../android/graphics/Matrix';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public build(): CursorAnchorInfo;
    public setComposingText(param0: number, param1: CharSequence): Builder;
    public setSelectionRange(param0: number, param1: number): Builder;
    public setInsertionMarkerLocation(param0: number, param1: number, param2: number, param3: number, param4: number): Builder;
    public addCharacterBounds(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number): Builder;
    public setMatrix(param0: Matrix): Builder;
    public reset(): void;
}
