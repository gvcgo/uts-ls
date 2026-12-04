import ThreadsColumns from '../../android/provider/Telephony/ThreadsColumns';
import CarrierId from '../../android/provider/Telephony/CarrierId';
import Carriers from '../../android/provider/Telephony/Carriers';
import MmsSms from '../../android/provider/Telephony/MmsSms';
import CanonicalAddressesColumns from '../../android/provider/Telephony/CanonicalAddressesColumns';
import Sms from '../../android/provider/Telephony/Sms';
import Threads from '../../android/provider/Telephony/Threads';
import Mms from '../../android/provider/Telephony/Mms';
import TextBasedSmsColumns from '../../android/provider/Telephony/TextBasedSmsColumns';
import ServiceStateTable from '../../android/provider/Telephony/ServiceStateTable';
import BaseMmsColumns from '../../android/provider/Telephony/BaseMmsColumns';
import Class from '../../java/lang/Class';
export default class Telephony {
    public static class: Class<Telephony>;
    static Threads: typeof Threads;
    static Carriers: typeof Carriers;
    static Mms: typeof Mms;
    static CarrierId: typeof CarrierId;
    static CanonicalAddressesColumns: typeof CanonicalAddressesColumns;
    static TextBasedSmsColumns: typeof TextBasedSmsColumns;
    static ThreadsColumns: typeof ThreadsColumns;
    static Sms: typeof Sms;
    static ServiceStateTable: typeof ServiceStateTable;
    static BaseMmsColumns: typeof BaseMmsColumns;
    static MmsSms: typeof MmsSms;
}
