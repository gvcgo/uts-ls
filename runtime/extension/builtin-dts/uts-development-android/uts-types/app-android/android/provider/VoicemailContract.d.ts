import Voicemails from '../../android/provider/VoicemailContract/Voicemails';
import Status from '../../android/provider/VoicemailContract/Status';
import Class from '../../java/lang/Class';
export default class VoicemailContract {
    public static class: Class<VoicemailContract>;
    public static AUTHORITY: string;
    public static ACTION_SYNC_VOICEMAIL: string;
    public static PARAM_KEY_SOURCE_PACKAGE: string;
    public static ACTION_FETCH_VOICEMAIL: string;
    public static EXTRA_PHONE_ACCOUNT_HANDLE: string;
    public static ACTION_NEW_VOICEMAIL: string;
    public static EXTRA_SELF_CHANGE: string;
    static Status: typeof Status;
    static Voicemails: typeof Voicemails;
}
