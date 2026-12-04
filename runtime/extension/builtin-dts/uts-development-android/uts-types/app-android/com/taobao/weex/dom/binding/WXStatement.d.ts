import Cloneable from '../../../../../java/lang/Cloneable';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import SimpleArrayMap from '../../../../../androidx/collection/SimpleArrayMap';
import ArrayMap from '../../../../../androidx/collection/ArrayMap';
export default class WXStatement extends ArrayMap implements Cloneable {
    public static class: Class<WXStatement>;
    public static WX_ONCE: string;
    public static WX_FOR_INDEX: string;
    public static WX_FOR: string;
    public static WX_FOR_ITEM: string;
    public static WX_FOR_LIST: string;
    public static WX_IF: string;
    public constructor();
    public constructor(param0: SimpleArrayMap<any, any>);
    protected clone(): Object;
    protected clone(): WXStatement;
}
