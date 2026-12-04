import InputMethodSubtype from '../../../../android/view/inputmethod/InputMethodSubtype';
import Class from '../../../../java/lang/Class';
export default class InputMethodSubtypeBuilder {
    public static class: Class<InputMethodSubtypeBuilder>;
    public constructor();
    public setSubtypeId(param0: number): InputMethodSubtypeBuilder;
    public setLanguageTag(param0: string): InputMethodSubtypeBuilder;
    public setSubtypeMode(param0: string): InputMethodSubtypeBuilder;
    public build(): InputMethodSubtype;
    public setOverridesImplicitlyEnabledSubtype(param0: boolean): InputMethodSubtypeBuilder;
    public setIsAsciiCapable(param0: boolean): InputMethodSubtypeBuilder;
    public setSubtypeLocale(param0: string): InputMethodSubtypeBuilder;
    public setIsAuxiliary(param0: boolean): InputMethodSubtypeBuilder;
    public setSubtypeIconResId(param0: number): InputMethodSubtypeBuilder;
    public setSubtypeNameResId(param0: number): InputMethodSubtypeBuilder;
    public setSubtypeExtraValue(param0: string): InputMethodSubtypeBuilder;
}
