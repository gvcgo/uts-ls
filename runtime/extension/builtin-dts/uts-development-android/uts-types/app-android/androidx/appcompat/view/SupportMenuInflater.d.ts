import Context from '../../../android/content/Context';
import AttributeSet from '../../../android/util/AttributeSet';
import MenuInflater from '../../../android/view/MenuInflater';
import Menu from '../../../android/view/Menu';
import Class from '../../../java/lang/Class';
import Object from '../../../java/lang/Object';
import XmlPullParser from '../../../org/xmlpull/v1/XmlPullParser';
export default class SupportMenuInflater extends MenuInflater {
    public static class: Class<SupportMenuInflater>;
    public mContext: Context;
    public mActionViewConstructorArguments: Object[];
    public mActionProviderConstructorArguments: Object[];
    public static ACTION_VIEW_CONSTRUCTOR_SIGNATURE: Class<any>[];
    public static NO_ID: number;
    public static ACTION_PROVIDER_CONSTRUCTOR_SIGNATURE: Class<any>[];
    public static LOG_TAG: string;
    public constructor(param0: Context);
    public inflate(param0: number, param1: Menu): void;
    public getRealOwner(): Object;
}
