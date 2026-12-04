import Class from '../../../java/lang/Class';
import UI from '../../../android/provider/Contacts/Intents/UI';
import Insert from '../../../android/provider/Contacts/Intents/Insert';
export default class Intents {
    public static class: Class<Intents>;
    public static SEARCH_SUGGESTION_DIAL_NUMBER_CLICKED: string;
    public static EXTRA_CREATE_DESCRIPTION: string;
    public static EXTRA_FORCE_CREATE: string;
    public static SEARCH_SUGGESTION_CLICKED: string;
    public static SHOW_OR_CREATE_CONTACT: string;
    public static ATTACH_IMAGE: string;
    public static SEARCH_SUGGESTION_CREATE_CONTACT_CLICKED: string;
    static UI: typeof UI;
    static Insert: typeof Insert;
    public constructor();
}
