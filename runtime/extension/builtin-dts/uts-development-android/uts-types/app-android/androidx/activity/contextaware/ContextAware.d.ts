import Context from '../../../android/content/Context';
import OnContextAvailableListener from '../../../androidx/activity/contextaware/OnContextAvailableListener';
import Class from '../../../java/lang/Class';
export default interface ContextAware {
    addOnContextAvailableListener(param0: OnContextAvailableListener): void;
    removeOnContextAvailableListener(param0: OnContextAvailableListener): void;
    peekAvailableContext(): Context;
}
