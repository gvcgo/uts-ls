import Context from '../../../../../android/content/Context';
import Class from '../../../../../java/lang/Class';
import ContextWrapper from '../../../../../android/content/ContextWrapper';
export default class SafeToastContext extends ContextWrapper {
    public static class: Class<SafeToastContext>;
    public constructor(param0: Context);
    public getApplicationContext(): Context;
}
