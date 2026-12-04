import TextLinks from '../../../android/view/textclassifier/TextLinks';
import Context from '../../../android/content/Context';
import CharSequence from '../../../java/lang/CharSequence';
import Uri from '../../../android/net/Uri';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
export default class Item {
    public static class: Class<Item>;
    public constructor(param0: CharSequence, param1: string);
    public constructor(param0: CharSequence);
    public constructor(param0: Uri);
    public constructor(param0: CharSequence, param1: Intent, param2: Uri);
    public constructor(param0: Intent);
    public constructor(param0: CharSequence, param1: string, param2: Intent, param3: Uri);
    public coerceToStyledText(param0: Context): CharSequence;
    public toString(): string;
    public getUri(): Uri;
    public getHtmlText(): string;
    public getTextLinks(): TextLinks;
    public getIntent(): Intent;
    public coerceToHtmlText(param0: Context): string;
    public getText(): CharSequence;
    public coerceToText(param0: Context): CharSequence;
}
