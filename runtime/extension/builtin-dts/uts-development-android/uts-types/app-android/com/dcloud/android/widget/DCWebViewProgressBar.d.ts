import Context from '../../../../android/content/Context';
import Interpolator from '../../../../android/view/animation/Interpolator';
import ProgressBar from '../../../../android/widget/ProgressBar';
import Class from '../../../../java/lang/Class';
export default class DCWebViewProgressBar extends ProgressBar {
    public static class: Class<DCWebViewProgressBar>;
    public alpha: number;
    public isFinish: boolean;
    public mCurrentAnmiator: io.dcloud.nineoldandroids.animation.ObjectAnimator;
    public constructor(param0: Context);
    public setAlphaInt(param0: number): void;
    public setColorInt(param0: number): void;
    public finishProgress(): void;
    public startProgress(): void;
}
