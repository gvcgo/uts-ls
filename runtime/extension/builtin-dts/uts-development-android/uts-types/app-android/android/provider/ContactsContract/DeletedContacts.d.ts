import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import DeletedContactsColumns from '../../../android/provider/ContactsContract/DeletedContactsColumns';
export default class DeletedContacts implements DeletedContactsColumns {
    public static class: Class<DeletedContacts>;
    public static CONTENT_URI: Uri;
    public static DAYS_KEPT_MILLISECONDS: number;
}
