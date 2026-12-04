import Context from '../../android/content/Context';
import Class from '../../java/lang/Class';
import ContextWrapper from '../../android/content/ContextWrapper';
export default class MutableContextWrapper extends ContextWrapper {
    public static class: Class<MutableContextWrapper>;
    public constructor(param0: Context);
    public setBaseContext(param0: Context): void;
}
