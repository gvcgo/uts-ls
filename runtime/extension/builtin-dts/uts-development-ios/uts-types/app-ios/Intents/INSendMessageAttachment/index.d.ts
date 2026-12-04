import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INSendMessageAttachment extends ObjectiveC.NSObject{
    /**
     * @paramLabel audioMessageFile
     */
    constructor(audioMessageFile: Intents.INFile);
    audioMessageFile: Intents.INFile
    constructor();
}