import Context from '../../../../../android/content/Context';
import AnimationListener from '../../../../../android/view/animation/Animation/AnimationListener';
import ImageView from '../../../../../android/widget/ImageView';
import Class from '../../../../../java/lang/Class';
export default class CircleImageView extends ImageView {
    public static class: Class<CircleImageView>;
    public mUseElevation: boolean;
    public constructor(param0: Context, param1: number, param2: number, param3: boolean);
    public constructor(param0: Context, param1: number, param2: number);
    public setBackgroundColorRes(param0: number): void;
    public setAnimationListener(param0: AnimationListener): void;
    protected onMeasure(param0: number, param1: number): void;
    public onAnimationStart(): void;
    public onAnimationEnd(): void;
    public setBackgroundColor(param0: number): void;
}
