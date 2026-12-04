import Context from '../../../android/content/Context';
import OnContextAvailableListener from '../../../androidx/activity/contextaware/OnContextAvailableListener';
import Set from '../../../java/util/Set';
import Class from '../../../java/lang/Class';
export default class ContextAwareHelper {
    public static class: Class<ContextAwareHelper>;
    public constructor();
    public addOnContextAvailableListener(param0: OnContextAvailableListener): void;
    public removeOnContextAvailableListener(param0: OnContextAvailableListener): void;
    public clearAvailableContext(): void;
    public peekAvailableContext(): Context;
    public dispatchOnContextAvailable(param0: Context): void;
}
