import Context from '../../../android/content/Context';
import LayoutParams from '../../../android/view/ViewGroup/LayoutParams';
import AttributeSet from '../../../android/util/AttributeSet';
import Class from '../../../java/lang/Class';
export default class MarginLayoutParams extends LayoutParams {
    public static class: Class<MarginLayoutParams>;
    public rightMargin: number;
    public topMargin: number;
    public bottomMargin: number;
    public leftMargin: number;
    public constructor(param0: number, param1: number);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: MarginLayoutParams);
    public constructor(param0: LayoutParams);
    public getMarginStart(): number;
    public getLayoutDirection(): number;
    public setMarginEnd(param0: number): void;
    public setMargins(param0: number, param1: number, param2: number, param3: number): void;
    public setMarginStart(param0: number): void;
    public setLayoutDirection(param0: number): void;
    public resolveLayoutDirection(param0: number): void;
    public getMarginEnd(): number;
    public isMarginRelative(): boolean;
}
