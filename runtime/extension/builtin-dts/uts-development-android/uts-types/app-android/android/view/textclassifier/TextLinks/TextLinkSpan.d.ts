import TextLink from '../../../../android/view/textclassifier/TextLinks/TextLink';
import View from '../../../../android/view/View';
import Class from '../../../../java/lang/Class';
import ClickableSpan from '../../../../android/text/style/ClickableSpan';
export default class TextLinkSpan extends ClickableSpan {
    public static class: Class<TextLinkSpan>;
    public constructor(param0: TextLink);
    public getTextLink(): TextLink;
    public onClick(param0: View): void;
}
