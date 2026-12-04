import Executor from '../../../java/util/concurrent/Executor';
import UiTranslationStateCallback from '../../../android/view/translation/UiTranslationStateCallback';
import Class from '../../../java/lang/Class';
export default class UiTranslationManager {
    public static class: Class<UiTranslationManager>;
    public constructor();
    public registerUiTranslationStateCallback(param0: Executor, param1: UiTranslationStateCallback): void;
    public unregisterUiTranslationStateCallback(param0: UiTranslationStateCallback): void;
}
