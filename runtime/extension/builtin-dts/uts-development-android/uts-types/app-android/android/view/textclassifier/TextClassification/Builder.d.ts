import Bundle from '../../../../android/os/Bundle';
import TextClassification from '../../../../android/view/textclassifier/TextClassification';
import RemoteAction from '../../../../android/app/RemoteAction';
import Intent from '../../../../android/content/Intent';
import Class from '../../../../java/lang/Class';
import Drawable from '../../../../android/graphics/drawable/Drawable';
import OnClickListener from '../../../../android/view/View/OnClickListener';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setEntityType(param0: string, param1: number): Builder;
    public setId(param0: string): Builder;
    public addAction(param0: RemoteAction): Builder;
    public setLabel(param0: string): Builder;
    public setExtras(param0: Bundle): Builder;
    public setIcon(param0: Drawable): Builder;
    public setIntent(param0: Intent): Builder;
    public setText(param0: string): Builder;
    public setOnClickListener(param0: OnClickListener): Builder;
    public build(): TextClassification;
}
