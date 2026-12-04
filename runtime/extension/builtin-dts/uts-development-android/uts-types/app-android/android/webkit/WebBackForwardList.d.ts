import Cloneable from '../../java/lang/Cloneable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import WebHistoryItem from '../../android/webkit/WebHistoryItem';
import Serializable from '../../java/io/Serializable';
export default class WebBackForwardList implements Cloneable, Serializable {
    public static class: Class<WebBackForwardList>;
    public constructor();
    public getCurrentItem(): WebHistoryItem;
    public getSize(): number;
    protected clone(): Object;
    public getItemAtIndex(param0: number): WebHistoryItem;
    protected clone(): WebBackForwardList;
    public getCurrentIndex(): number;
}
