import Style from '../../../android/app/Notification/Style';
import CharSequence from '../../../java/lang/CharSequence';
import Person from '../../../android/app/Person';
import Class from '../../../java/lang/Class';
import PendingIntent from '../../../android/app/PendingIntent';
import Icon from '../../../android/graphics/drawable/Icon';
export default class CallStyle extends Style {
    public static class: Class<CallStyle>;
    public constructor();
    public setIsVideo(param0: boolean): CallStyle;
    public setVerificationText(param0: CharSequence): CallStyle;
    public setDeclineButtonColorHint(param0: number): CallStyle;
    public setAnswerButtonColorHint(param0: number): CallStyle;
    public setVerificationIcon(param0: Icon): CallStyle;
    public static forScreeningCall(param0: Person, param1: PendingIntent, param2: PendingIntent): CallStyle;
    public static forOngoingCall(param0: Person, param1: PendingIntent): CallStyle;
    public static forIncomingCall(param0: Person, param1: PendingIntent, param2: PendingIntent): CallStyle;
}
