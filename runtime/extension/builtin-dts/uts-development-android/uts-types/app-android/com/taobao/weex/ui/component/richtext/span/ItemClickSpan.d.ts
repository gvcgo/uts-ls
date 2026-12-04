import View from '../../../../../../../android/view/View';
import Class from '../../../../../../../java/lang/Class';
import ClickableSpan from '../../../../../../../android/text/style/ClickableSpan';
export default class ItemClickSpan extends ClickableSpan {
    public static class: Class<ItemClickSpan>;
    public constructor(param0: string, param1: string, param2: string);
    public onClick(param0: View): void;
}
