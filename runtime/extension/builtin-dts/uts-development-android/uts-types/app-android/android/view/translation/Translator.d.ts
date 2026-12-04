import Consumer from '../../../java/util/function/Consumer';
import TranslationRequest from '../../../android/view/translation/TranslationRequest';
import Executor from '../../../java/util/concurrent/Executor';
import CancellationSignal from '../../../android/os/CancellationSignal';
import Class from '../../../java/lang/Class';
export default class Translator {
    public static class: Class<Translator>;
    public constructor();
    public destroy(): void;
    public translate(param0: TranslationRequest, param1: CancellationSignal, param2: Executor, param3: Consumer<any>): void;
    public isDestroyed(): boolean;
}
