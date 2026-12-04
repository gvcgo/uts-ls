import Consumer from '../../../java/util/function/Consumer';
import Executor from '../../../java/util/concurrent/Executor';
import Set from '../../../java/util/Set';
import Class from '../../../java/lang/Class';
import PendingIntent from '../../../android/app/PendingIntent';
import TranslationContext from '../../../android/view/translation/TranslationContext';
export default class TranslationManager {
    public static class: Class<TranslationManager>;
    public constructor();
    public createOnDeviceTranslator(param0: TranslationContext, param1: Executor, param2: Consumer<any>): void;
    public getOnDeviceTranslationCapabilities(param0: number, param1: number): Set<any>;
    public removeOnDeviceTranslationCapabilityUpdateListener(param0: Consumer<any>): void;
    public getOnDeviceTranslationSettingsActivityIntent(): PendingIntent;
    public addOnDeviceTranslationCapabilityUpdateListener(param0: Executor, param1: Consumer<any>): void;
}
