import Bundle from '../../../../android/os/Bundle';
import AssistContent from '../../../../android/app/assist/AssistContent';
import Class from '../../../../java/lang/Class';
import AssistStructure from '../../../../android/app/assist/AssistStructure';
import ActivityId from '../../../../android/service/voice/VoiceInteractionSession/ActivityId';
export default class AssistState {
    public static class: Class<AssistState>;
    public constructor();
    public getAssistContent(): AssistContent;
    public isFocused(): boolean;
    public getAssistData(): Bundle;
    public getCount(): number;
    public getActivityId(): ActivityId;
    public getAssistStructure(): AssistStructure;
    public getIndex(): number;
}
