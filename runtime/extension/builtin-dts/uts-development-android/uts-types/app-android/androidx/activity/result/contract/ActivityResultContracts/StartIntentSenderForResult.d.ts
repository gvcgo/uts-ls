import Context from '../../../../../android/content/Context';
import IntentSenderRequest from '../../../../../androidx/activity/result/IntentSenderRequest';
import Object from '../../../../../java/lang/Object';
import Intent from '../../../../../android/content/Intent';
import Class from '../../../../../java/lang/Class';
import ActivityResultContract from '../../../../../androidx/activity/result/contract/ActivityResultContract';
import ActivityResult from '../../../../../androidx/activity/result/ActivityResult';
export default class StartIntentSenderForResult extends ActivityResultContract {
    public static class: Class<StartIntentSenderForResult>;
    public static ACTION_INTENT_SENDER_REQUEST: string;
    public static EXTRA_SEND_INTENT_EXCEPTION: string;
    public static EXTRA_INTENT_SENDER_REQUEST: string;
    public constructor();
    public parseResult(param0: number, param1: Intent): Object;
    public createIntent(param0: Context, param1: IntentSenderRequest): Intent;
    public parseResult(param0: number, param1: Intent): ActivityResult;
    public createIntent(param0: Context, param1: Object): Intent;
}
