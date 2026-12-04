import CharSequence from '../../java/lang/CharSequence';
import Appendable from '../../java/lang/Appendable';
import Object from '../../java/lang/Object';
import Function1 from '../../kotlin/jvm/functions/Function1';
import Class from '../../java/lang/Class';
export default class StringsKt__AppendableKt {
    public static class: Class<StringsKt__AppendableKt>;
    public constructor();
    public static appendRange<T>(param0: Appendable, param1: CharSequence, param2: number, param3: number): Appendable;
    public static appendElement<T>(param0: Appendable, param1: Object, param2: Function1<any> | undefined): void;
    public static append<T>(param0: Appendable, param1: CharSequence[]): Appendable;
}
