import Spanned from '../../../android/text/Spanned';
import ImageGetter from '../../../android/text/Html/ImageGetter';
import TagHandler from '../../../android/text/Html/TagHandler';
import Class from '../../../java/lang/Class';
export default class HtmlCompat {
    public static class: Class<HtmlCompat>;
    public static FROM_HTML_MODE_LEGACY: number;
    public static FROM_HTML_SEPARATOR_LINE_BREAK_LIST_ITEM: number;
    public static FROM_HTML_OPTION_USE_CSS_COLORS: number;
    public static FROM_HTML_SEPARATOR_LINE_BREAK_HEADING: number;
    public static FROM_HTML_SEPARATOR_LINE_BREAK_LIST: number;
    public static FROM_HTML_SEPARATOR_LINE_BREAK_BLOCKQUOTE: number;
    public static FROM_HTML_MODE_COMPACT: number;
    public static TO_HTML_PARAGRAPH_LINES_INDIVIDUAL: number;
    public static FROM_HTML_SEPARATOR_LINE_BREAK_DIV: number;
    public static TO_HTML_PARAGRAPH_LINES_CONSECUTIVE: number;
    public static FROM_HTML_SEPARATOR_LINE_BREAK_PARAGRAPH: number;
    public static fromHtml(param0: string, param1: number): Spanned;
    public static fromHtml(param0: string, param1: number, param2: ImageGetter, param3: TagHandler): Spanned;
    public static toHtml(param0: Spanned, param1: number): string;
}
