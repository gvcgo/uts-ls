import MarginLayoutParams from '../../../android/view/ViewGroup/MarginLayoutParams';
import Context from '../../../android/content/Context';
import LayoutParams from '../../../android/view/ViewGroup/LayoutParams';
import AttributeSet from '../../../android/util/AttributeSet';
import Class from '../../../java/lang/Class';
export default class LayoutParams extends MarginLayoutParams {
    public static class: Class<LayoutParams>;
    public alignWithParent: boolean;
    public constructor(param0: number, param1: number);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: MarginLayoutParams);
    public constructor(param0: LayoutParams);
    public constructor(param0: LayoutParams);
    public getRules(): number[];
    public addRule(param0: number, param1: number): void;
    public getRule(param0: number): number;
    public addRule(param0: number): void;
    public resolveLayoutDirection(param0: number): void;
    public debug(param0: string): string;
    public removeRule(param0: number): void;
}
