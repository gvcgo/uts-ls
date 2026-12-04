import OnExitAnimationListener from '../../android/window/SplashScreen/OnExitAnimationListener';
import Class from '../../java/lang/Class';
export default interface SplashScreen {
    static OnExitAnimationListener: typeof OnExitAnimationListener;
    setSplashScreenTheme(param0: number): void;
    clearOnExitAnimationListener(): void;
    setOnExitAnimationListener(param0: OnExitAnimationListener): void;
}
