import CharSequence from '../../java/lang/CharSequence';
import Appendable from '../../java/lang/Appendable';
import Spannable from '../../android/text/Spannable';
import GetChars from '../../android/text/GetChars';
import Factory from '../../android/text/Editable/Factory';
import Class from '../../java/lang/Class';
import InputFilter from '../../android/text/InputFilter';
export default interface Editable extends CharSequence, GetChars, Spannable, Appendable {
    static Factory: typeof Factory;
    replace(param0: number, param1: number, param2: CharSequence, param3: number, param4: number): Editable;
    clearSpans(): void;
    append(param0: string): Editable;
    append(param0: CharSequence, param1: number, param2: number): Appendable;
    append(param0: CharSequence, param1: number, param2: number): Editable;
    append(param0: CharSequence): Appendable;
    replace(param0: number, param1: number, param2: CharSequence): Editable;
    insert(param0: number, param1: CharSequence, param2: number, param3: number): Editable;
    delete(param0: number, param1: number): Editable;
    clear(): void;
    setFilters(param0: InputFilter[]): void;
    getFilters(): InputFilter[];
    insert(param0: number, param1: CharSequence): Editable;
    append(param0: CharSequence): Editable;
    append(param0: string): Appendable;
}
