import Builder from '../../android/security/ConfirmationPrompt/Builder';
import Context from '../../android/content/Context';
import ConfirmationCallback from '../../android/security/ConfirmationCallback';
import Executor from '../../java/util/concurrent/Executor';
import Class from '../../java/lang/Class';
export default class ConfirmationPrompt {
    public static class: Class<ConfirmationPrompt>;
    static Builder: typeof Builder;
    public cancelPrompt(): void;
    public presentPrompt(param0: Executor, param1: ConfirmationCallback): void;
    public static isSupported(param0: Context): boolean;
}
