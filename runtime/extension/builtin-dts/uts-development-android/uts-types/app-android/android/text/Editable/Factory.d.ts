import CharSequence from '../../../java/lang/CharSequence';
import Class from '../../../java/lang/Class';
import Editable from '../../../android/text/Editable';
export default class Factory {
    public static class: Class<Factory>;
    public constructor();
    public newEditable(param0: CharSequence): Editable;
    public static getInstance(): Factory;
}
