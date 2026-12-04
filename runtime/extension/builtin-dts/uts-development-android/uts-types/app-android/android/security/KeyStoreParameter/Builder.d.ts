import Context from '../../../android/content/Context';
import KeyStoreParameter from '../../../android/security/KeyStoreParameter';
import Class from '../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: Context);
    public setEncryptionRequired(param0: boolean): Builder;
    public build(): KeyStoreParameter;
}
