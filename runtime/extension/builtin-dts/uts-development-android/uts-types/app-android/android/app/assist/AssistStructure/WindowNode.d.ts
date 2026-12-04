import ViewNode from '../../../../android/app/assist/AssistStructure/ViewNode';
import CharSequence from '../../../../java/lang/CharSequence';
import Class from '../../../../java/lang/Class';
export default class WindowNode {
    public static class: Class<WindowNode>;
    public constructor();
    public getDisplayId(): number;
    public getTop(): number;
    public getWidth(): number;
    public getRootViewNode(): ViewNode;
    public getTitle(): CharSequence;
    public getHeight(): number;
    public getLeft(): number;
}
