import Duration from '../../java/time/Duration';
import FrameLayout from '../../android/widget/FrameLayout';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import Instant from '../../java/time/Instant';
export default class SplashScreenView extends FrameLayout {
    public static class: Class<SplashScreenView>;
    public constructor();
    public getIconAnimationDuration(): Duration;
    public remove(): void;
    public getIconAnimationStart(): Instant;
    protected onDetachedFromWindow(): void;
    public getIconView(): View;
    public setAlpha(param0: number): void;
}
