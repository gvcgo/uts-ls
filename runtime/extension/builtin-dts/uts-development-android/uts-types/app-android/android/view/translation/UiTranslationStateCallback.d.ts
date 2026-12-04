import Class from '../../../java/lang/Class';
import ULocale from '../../../android/icu/util/ULocale';
export default interface UiTranslationStateCallback {
    onResumed(param0: ULocale, param1: ULocale): void;
    onPaused(): void;
    onStarted(param0: ULocale, param1: ULocale): void;
    onFinished(): void;
}
